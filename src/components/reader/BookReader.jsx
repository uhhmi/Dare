/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef, useCallback } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import { useTranslation } from "react-i18next";

import { Button } from "../utils/Pin&Button.jsx";
import ThumbnailsSidebar from "./ThumbnailsSidebar.jsx";
import Loading from "../utils/Loading.jsx";
import DarkModeToggle from "../utils/DarkModeToggle.jsx";

import MessageContainer from "../utils/Message.jsx";

import useMessages from "../../hooks/ui/useMessages.js";

import PropTypes from "prop-types";

GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function BookReader({ pdfUrl, slugID }) {
  // Responsive state
  const [ isMobile, setIsMobile ] = useState(window.innerWidth < 1024);

  // Transalation
  const { t } = useTranslation();
  // Messages Hooks
  const { messages, showMessages } = useMessages(); 
  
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

  const [ hasLoaded, setHasLoaded ] = useState(false);
  
  // Refs
  const mainContainerRef = useRef(null);
  const isRenderingRef = useRef(false);

  // Drag refs
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const scrollTopRef = useRef(0);

  // isMobile flag
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      
      if (mobile && doublePageMode) {
        setDoublePageMode(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    
    return () => window.removeEventListener("resize", handleResize);
  }, [doublePageMode]);

  // Restore Memory
  useEffect(() => {
    const saved = localStorage.getItem(`book-progress:${slugID}`);
    if (saved) {
      try {
        const { currentPage, doublePageMode, scale } = JSON.parse(saved);
        if (currentPage) setCurrentPage(currentPage);
        if (typeof doublePageMode === "boolean") setDoublePageMode(doublePageMode);
        if (scale) setScale(scale);
      } catch {
        console.warn("Invalid progress data")
      }
    }
    setHasLoaded(true);
  }, [slugID])

  // Page Memory
  useEffect(() => {
    if (!hasLoaded) return;
    localStorage.setItem(`book-progress:${slugID}`, JSON.stringify({
      currentPage,
      doublePageMode,
      scale
    }));
  }, [slugID, currentPage, doublePageMode, scale, hasLoaded]);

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
      } catch { 
        showMessages({ type: "error", message: t("msgBookNotRender")})
      };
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
      } catch {
        showMessages({ type: "warning", message: t("msgBookPageNotLoaded")});
      };
    };
    
    loadAllPages();
  }, [pdf, totalPages]);

  useEffect(() => {
    if (
      !pdf ||
      !totalPages ||
      allPages.length !== totalPages ||
      currentPage < 1 ||
      currentPage > totalPages ||
      isRenderingRef.current
    ) {
      return;
    }

    let isMounted = true;
    let renderTimer;
    isRenderingRef.current = true;
    renderTimer = setTimeout(() => setIsRendering(true), 250);

    const renderPages = async () => {
      try {
        const container = mainContainerRef.current;
        if (!container) return;

        container.innerHTML = "";
        const wrapper = document.createElement("div");
        wrapper.className = `relative flex justify-center items-start min-w-fit min-h-fit ${doublePageMode ? "gap-2" : ""}`;
        container.appendChild(wrapper);

        const renderScale = 2;

        const page1 = allPages[currentPage - 1] || await pdf.getPage(currentPage);
        const viewport1 = page1.getViewport({ scale: renderScale });

        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;

        const canvas1 = document.createElement("canvas");
        const context1 = canvas1.getContext("2d");

        canvas1.width = Math.floor(viewport1.width);
        canvas1.height = Math.floor(viewport1.height);

        canvas1.style.width = isMobile ? `${containerWidth * scale}px` : `${(containerWidth / 1.5) * scale}`;
        canvas1.style.height = `${containerHeight * scale}px`;

        wrapper.appendChild(canvas1);

        await page1.render({
          canvasContext: context1,
          viewport: viewport1,
        }).promise;

        // 🔹 Render second page if in double-page mode
        if (doublePageMode && currentPage + 1 <= totalPages) {
          const page2 = allPages[currentPage] || await pdf.getPage(currentPage + 1);
          const viewport2 = page2.getViewport({ scale: renderScale });

          const canvas2 = document.createElement("canvas");
          const context2 = canvas2.getContext("2d");

          canvas2.width = Math.floor(viewport2.width);
          canvas2.height = Math.floor(viewport2.height);

          canvas2.style.width = isMobile ? `${containerWidth * scale}px` : `${(containerWidth / 1.5) * scale}`;
          canvas2.style.height = `${containerHeight * scale}px`;

          wrapper.appendChild(canvas2);

          await page2.render({
            canvasContext: context2,
            viewport: viewport2,
          }).promise;
        }
      } catch {
        showMessages({ type: "warning", message: t("msgBookPageNotRender")});
      } finally {
        if (isMounted) {
          clearTimeout(renderTimer);
          isRenderingRef.current = false;
          setIsRendering(false);
        }
      }
    };

    renderPages();

    return () => {
      isMounted = false;
      clearTimeout(renderTimer);
    };
  }, [pdf, currentPage, scale, totalPages, doublePageMode, allPages, isMobile]);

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

  const zoomIn = useCallback(() => setScale(prev => Math.min(prev + 0.10, 1.5)), []);
  const zoomOut = useCallback(() => setScale(prev => Math.max(prev - 0.10, 0.8)), []);

  // Drag Handlers

  const handlePointerDown = (e) => {
    const container = mainContainerRef.current;
    if (!container) return;

    isDraggingRef.current = true;
    container.style.cursor = "grabbing";
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    scrollLeftRef.current = container.scrollLeft;
    scrollTopRef.current = container.scrollTop;
  };

  const handlePointerMove = (e) => {
    const container = mainContainerRef.current;
    if (!container || !isDraggingRef.current) return;

    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    // Move the scroll proportionally — simple and direct
    container.scrollLeft = scrollLeftRef.current - dx;
    container.scrollTop = scrollTopRef.current - dy;
  };

  const handlePointerUp = () => {
    const container = mainContainerRef.current;
    if (!container) return;

    isDraggingRef.current = false;
    container.style.cursor = "grab";
  };

  return <>
    { messages?.length > 0 && <MessageContainer messages={messages} />}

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
        className="fixed z-10 top-1/2 left-2 -translate-y-1/2 lg:h-1/3"
      />
    )}

    {/* Displayed canvas */}

    <div 
      className={`absolute top-2/4 left-2/4 flex justify-center items-center bg-bland overflow-hidden -translate-2/4
        ${ !isMobile ? "w-[calc(100dvw-200px)] h-[calc(100dvh-100px)]" : "w-screen h-[calc(100dvh-150px)]"}
      `}
      style={{
        overscrollBehavior: 'contain',
        touchAction: 'manipulation',
      }}
    >
      <main 
        ref={mainContainerRef} 
        className="overflow-auto scrollbar-hidden w-full h-full"
        style={{
          touchAction: 'none',
          overscrollBehavior: 'none',
          cursor: 'grab',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      />
    </div>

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
        className="fixed z-10 top-1/2 -translate-y-1/2 right-2 lg:h-1/3"
      />
    )} 
  </>
};

export default BookReader;

BookReader.propTypes = {
  pdfUrl: PropTypes.string.isRequired,
  slugID: PropTypes.string.isRequired
};
