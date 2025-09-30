import React, { useEffect, useRef, useState } from 'react';

const ThumbnailsSidebar = ({ pages, currentPage, onPageSelect, isOpen, toggleOpen }) => {
  const containerRef = useRef(null);
  const [thumbnails, setThumbnails] = useState([]);

  // Load all thumbnails once when pages change
  useEffect(() => {
    if (!pages || !pages.length) return;

    const loadAllThumbnails = async () => {
      const loadedThumbnails = await Promise.all(
        pages.map(async (page) => {
          const viewport = page.getViewport({ scale: 0.2 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          
          await page.render({
            canvasContext: canvas.getContext("2d"),
            viewport
          }).promise;

          return {
            pageNumber: page.pageNumber,
            canvas,
            imgSrc: canvas.toDataURL() // Store as image URL
          };
        })
      );
      
      setThumbnails(loadedThumbnails);
    };

    loadAllThumbnails();
  }, [pages]);

  // Update the sidebar content
  useEffect(() => {
    if (!isOpen || !thumbnails.length || !containerRef.current) {
      containerRef.current?.replaceChildren();
      return;
    }

    containerRef.current.innerHTML = ''; // Clear existing content

    thumbnails.forEach(({ pageNumber, imgSrc }) => {
      const thumbnailContainer = document.createElement("div");
      thumbnailContainer.className = `flex flex-col items-center ${
        currentPage === pageNumber ? "outline outline-2 outline-blue-500" : ""
      }`;
      thumbnailContainer.dataset.pageNumber = pageNumber;
      thumbnailContainer.onclick = () => onPageSelect(pageNumber);

      // Create image element instead of canvas
      const img = document.createElement("img");
      img.src = imgSrc;
      img.alt = `Page ${pageNumber}`;
      img.className = "thumbnail-image";

      const pageNumberLabel = document.createElement("span");
      pageNumberLabel.textContent = pageNumber;
      pageNumberLabel.className = "text-center text-bland-shadow m-2";

      thumbnailContainer.appendChild(img);
      thumbnailContainer.appendChild(pageNumberLabel);
      containerRef.current.appendChild(thumbnailContainer);
    });
  }, [thumbnails, isOpen, currentPage, onPageSelect]);

  return (
  <>
    {isOpen && (
      <div 
        className="fixed inset-0 z-20 bg-black/40 "
        onClick={toggleOpen}
      />
    )}
    
    <aside 
      ref={containerRef}
      onClick={(e) => e.stopPropagation()}
      className={`fixed z-30 grid grid-cols-2 gap-4 p-4 
                min-w-3xs max-w-xs h-screen bg-blando-300 overflow-auto 
                ${isOpen ? "" : "-translate-x-full"} transition-transform duration-500 ease-in-out`} 
    />
  </>
  )
};

export default React.memo(ThumbnailsSidebar);
