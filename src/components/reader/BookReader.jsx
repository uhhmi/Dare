import { useState, useEffect, useRef, useCallback } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";

import { Button } from "../utils/Pin&Button.jsx";
import ThumbnailsSidebar from "./ThumbnailsSidebar.jsx";
import Loading from "../utils/Loading.jsx";
import DarkModeToggle from "../utils/DarkModeToggle.jsx";

import PropTypes from "prop-types";

GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function BookReader({ pdfUrl }) {
  // Responsive state
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [baseScale, setBaseScale] = useState(1);
  
  // Book state
  const [ pdf, setPdf ] = useState(null);
  const [ allPages, setAllPages ] = useState([]);
  const [ currentPage, setCurrentPage ] = useState(1);
  const [ scale, setScale ] = useState(1);
  const [ totalPages, setTotalPages ] = useState(0);
  const [ isRendering, setIsRendering ] = useState(false);

  // UI state
  const [ isFooterOpen, setFooterOpen ] = useState(true);
  const [ isSidebarOpen, setSidebarOpen ] = useState(false);
  const [ doublePageMode, setDoublePageMode ] = useState(!isMobile);
  const [ arrowActive, setArrowActive ] = useState(true);
  
  // Refs
  const mainContainerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      
      if (mobile && doublePageMode) {
        setDoublePageMode(false);
      }
      
      setScale(mobile ? 0.8 : 1);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    
    return () => window.removeEventListener("resize", handleResize);
  }, [doublePageMode]);


  // Load PDF document
  useEffect(() => {
    let isMounted = true;
    
    const renderPdf = async () => {
      try {
        const loadingTask = getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        if (isMounted) {
          setPdf(pdf);
          setTotalPages(pdf.numPages);
        }
      } catch (err) {
        console.error("Error rendering PDF: ", err);
      }
    };
    
    renderPdf();
    
    return () => {
      isMounted = false;
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (!pdf || !totalPages) return;
    
    const loadAllPages = async () => {
      try {
        const pages = await Promise.all(
          Array.from({ length: totalPages }, (_, i) => pdf.getPage(i + 1))
        );
        setAllPages(pages);
      } catch (error) {
        console.error("Error loading pages:", error);
      }
    };
    
    loadAllPages();
  }, [pdf, totalPages]);

  useEffect(() => {
    const calculateBaseScale = async () => {
      if (!pdf || currentPage < 1 || currentPage > totalPages) return;

      const container = mainContainerRef.current;
      if (!container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      const page = allPages[currentPage - 1] || await pdf.getPage(currentPage);
      const viewport = page.getViewport({ scale: 1 });

      // Calculate scale to fit both width and height
      const widthScale = (containerWidth * 0.95) / viewport.width; // 95% to add some margin
      const heightScale = (containerHeight * 0.95) / viewport.height;
      const newBaseScale = Math.min(widthScale, heightScale);

      setBaseScale(newBaseScale);
      setScale(1); // Reset user zoom to base scale
    };

    calculateBaseScale();
    window.addEventListener('resize', calculateBaseScale);
    return () => window.removeEventListener('resize', calculateBaseScale);

  }, [pdf, currentPage, totalPages, allPages]);

  useEffect(() => {
    if (!pdf || currentPage < 1 || currentPage > totalPages) return;

    let isMounted = true;
    setIsRendering(true);

    const renderPages = async () => {
      try {
        const container = mainContainerRef.current;
        if (!container) return;
        
        container.innerHTML = "";
        const wrapper = document.createElement("div");
        wrapper.className = `flex items-center justify-center ${doublePageMode ? "gap-4" : ""}`;
        wrapper.style.minHeight = "100%";
        container.appendChild(wrapper);

        const outputScale = window.devicePixelRatio || 1;
        const effectiveScale = baseScale * scale * outputScale;

        // Render first page
        const page1 = allPages[currentPage - 1] || await pdf.getPage(currentPage);
        const viewport1 = page1.getViewport({ scale: effectiveScale });

        const canvas1 = document.createElement('canvas');
        const context1 = canvas1.getContext('2d');
        canvas1.className = "max-w-full max-h-full object-contain";

        canvas1.width = Math.floor(viewport1.width);
        canvas1.height = Math.floor(viewport1.height);
        canvas1.style.width = `${viewport1.width / outputScale}px`;
        canvas1.style.height = `${viewport1.height / outputScale}px`;

        wrapper.appendChild(canvas1);
        await page1.render({
          canvasContext: context1,
          viewport: viewport1
        }).promise;

        // Render second page if in double page mode
        if (doublePageMode && currentPage + 1 <= totalPages) {
          const page2 = allPages[currentPage] || await pdf.getPage(currentPage + 1);
          const viewport2 = page2.getViewport({ scale: effectiveScale });

          const canvas2 = document.createElement('canvas');
          const context2 = canvas2.getContext('2d');
          canvas2.className = "max-w-full max-h-full object-contain";
          
          canvas2.width = Math.floor(viewport2.width);
          canvas2.height = Math.floor(viewport2.height);
          canvas2.style.width = `${viewport2.width / outputScale}px`;
          canvas2.style.height = `${viewport2.height / outputScale}px`; 

          wrapper.appendChild(canvas2);
          await page2.render({
            canvasContext: context2,
            viewport: viewport2
          }).promise;
        }

      } catch (error) {
        console.error('Error rendering pages:', error);
      } finally {
        if (isMounted) {
          setIsRendering(false);
        }
      }
    };

    renderPages();

    return () => {
      isMounted = false;
    };
  }, [pdf, currentPage, scale, totalPages, doublePageMode, allPages, baseScale]);

  const goToPreviousPage = useCallback(() => {
    setCurrentPage(prev => Math.max(1, prev - (doublePageMode ? 2 : 1)));
  }, [doublePageMode]);

  const goToNextPage = useCallback(() => {
    setCurrentPage(prev => {
      const nextPage = prev + (doublePageMode ? 2 : 1);
      const maxPage = doublePageMode ? totalPages - 1 : totalPages;
      return Math.min(nextPage, maxPage);
    });
  }, [doublePageMode, totalPages]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        goToPreviousPage();
      } else if (e.key === 'ArrowRight') {
        goToNextPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToPreviousPage, goToNextPage]);

  // Page navigation handlers
  const handlePageSelect = useCallback((pageNumber) => {
    setCurrentPage(pageNumber);
  }, []);

  const toggleDoublePage = useCallback(() => {
    if (doublePageMode) return;
    const newPage = currentPage % 2 === 0 ? currentPage - 1 : currentPage;
    setCurrentPage(Math.max(1, newPage));
    setDoublePageMode(true);
    setScale(1);
  }, [currentPage, doublePageMode]);

  const toggleSinglePage = useCallback(() => {
    if (!doublePageMode) return;
    setDoublePageMode(false);
    setScale(1);
  }, [doublePageMode]);

  const zoomIn = useCallback(() => setScale(prev => Math.min(prev + 0.15, 3)), []);
  const zoomOut = useCallback(() => setScale(prev => Math.max(prev - 0.15, 0.5)), []);

  return <>

    {/* Thumbnail menu */}

    <ThumbnailsSidebar 
      pages={allPages}
      currentPage={currentPage}
      onPageSelect={handlePageSelect}
      isOpen={isSidebarOpen}
      toggleOpen={() => setSidebarOpen(prev => !prev)}
    />

    {/* Mobile controls */}

    {isMobile && (
      <div className="fixed top-0 z-10 flex justify-between items-center p-2 w-full bg-blando-300 dark:bg-bland shadow-md">
        <Button
          type="sidebar"
          onClick={() => setSidebarOpen(prev => !prev)}
          active={isSidebarOpen}
          className="text-lg"
        />
        
        <span className="font-semibold dark:text-gray-300">
          {doublePageMode
            ? `${currentPage}-${Math.min(currentPage + 1, totalPages)}`
            : currentPage
          } / {totalPages}
        </span>
        
        <DarkModeToggle />
      </div>
    )}

    {/* Navigation Arrows */}

    {!isMobile && arrowActive && (
      <Button
        type="left"
        onClick={goToPreviousPage}
        disabled={currentPage <= 1}
        className="fixed top-1/2 left-2 -translate-y-1/2 lg:h-1/3"
      />
    )}

    {/* Displayed canvas */}

    <main 
      ref={mainContainerRef}
      className={`w-screen ${isMobile ? 'h-[calc(100vh)]' : 'h-screen'} overflow-auto bg-bland flex items-center justify-center`}
      style={{
        overscrollBehavior: 'contain',
        touchAction: 'manipulation',
      }}
    >
      {!pdf && <Loading />}
    </main>

    {isRendering && <Loading />}

    {/* Mobile controls */}

    {isMobile && (
      <div className="fixed bottom-0 z-10 flex justify-between items-center p-2 w-full bg-blando-300 dark:bg-bland shadow-md">
        <Button
          type="left"
          onClick={goToPreviousPage}
          disabled={currentPage <= 1}
        />
        
        <Button 
          type="out" 
          onClick={zoomOut} 
          disabled={scale <= 0.4}
        />
    
        <Button 
          type="in" 
          onClick={zoomIn} 
          disabled={scale >= 1.6}
        />

        <Button
          type="right"
          onClick={goToNextPage}
          disabled={currentPage + (doublePageMode ? 1 : 0) >= totalPages}
        />
      </div>
    )}

    {/* Desktop controls */}

    {!isMobile && <>
      <div className={`fixed bottom-4 right-1/4 hidden lg:flex justify-between items-center p-2 w-1/2 rounded-lg shadow-lg
        ${ isFooterOpen ? "bg-blando-300" : "bg-blando-300/50 translate-y-full"} transition-transform duration-500 ease-in-out`}
      >
        <DarkModeToggle />
  
        <span className="font-semibold dark:text-gray-300">
          {doublePageMode
            ? `${currentPage}-${Math.min(currentPage + 1, totalPages)}`
            : currentPage
          } / {totalPages}
        </span>
      
        <div className="flex items-center gap-2">
          <Button
            type="sidebar"
            onClick={() => setSidebarOpen(prev => !prev)}
            active={isSidebarOpen}
          />

          <Button
            type="active"
            onClick={() => setArrowActive(prev => !prev)}
            active={arrowActive}
          />

          <Button
            type="single"
            onClick={toggleSinglePage}
            active={!doublePageMode}
          />

          <Button
            type="double"
            onClick={toggleDoublePage}
            active={doublePageMode}
          />

          <div className="flex flex-col gap-1">
            <Button 
              type="out" 
              onClick={zoomOut} 
              disabled={scale <= 0.4}
            />

            <Button 
              type="in" 
              onClick={zoomIn} 
              disabled={scale >= 1.6}
            />
          </div>

        </div>
      </div>

      <Button 
        type="down"
        onClick={() => setFooterOpen(prevState => !prevState)}
        disabled={isMobile}
        className={`fixed bottom-17 lg:right-1/6 xl:right-1/5 ${isFooterOpen ? "bg-blando-300" : "bg-blando-300/80 rotate-180 translate-y-17"}`}
      />
    </>}

    {/* Navigation Arrow */}

    {!isMobile && arrowActive && (
      <Button
        type="right"
        onClick={goToNextPage}
        disabled={currentPage + (doublePageMode ? 1 : 0) >= totalPages}
        className="fixed top-1/2 -translate-y-1/2 right-2 lg:h-1/3"
      />
    )} 
  </>
};

export default BookReader;

BookReader.propTypes = {
  pdfUrl: PropTypes.string.isRequired
};
