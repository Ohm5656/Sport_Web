import { useEffect } from 'react';

export function MetaTags() {
  useEffect(() => {
    // Set viewport meta tag
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute(
        'content',
        'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes, viewport-fit=cover'
      );
    }

    // Set theme color
    let themeColor = document.querySelector('meta[name="theme-color"]');
    if (!themeColor) {
      themeColor = document.createElement('meta');
      themeColor.setAttribute('name', 'theme-color');
      document.head.appendChild(themeColor);
    }
    themeColor.setAttribute('content', '#2B88D9');

    // Set apple mobile web app capable
    let appleMobile = document.querySelector('meta[name="apple-mobile-web-app-capable"]');
    if (!appleMobile) {
      appleMobile = document.createElement('meta');
      appleMobile.setAttribute('name', 'apple-mobile-web-app-capable');
      document.head.appendChild(appleMobile);
    }
    appleMobile.setAttribute('content', 'yes');

    // Set apple mobile web app status bar style
    let appleStatusBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (!appleStatusBar) {
      appleStatusBar = document.createElement('meta');
      appleStatusBar.setAttribute('name', 'apple-mobile-web-app-status-bar-style');
      document.head.appendChild(appleStatusBar);
    }
    appleStatusBar.setAttribute('content', 'default');

    // Set apple mobile web app title
    let appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (!appleTitle) {
      appleTitle = document.createElement('meta');
      appleTitle.setAttribute('name', 'apple-mobile-web-app-title');
      document.head.appendChild(appleTitle);
    }
    appleTitle.setAttribute('content', 'Muay Thai Pro');

    // Set description
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', 'Premium Muay Thai & Sportswear - เสื้อผ้าและอุปกรณ์กีฬาคุณภาพสูง');

    // Mobile optimizations
    let mobileOptimized = document.querySelector('meta[name="mobile-web-app-capable"]');
    if (!mobileOptimized) {
      mobileOptimized = document.createElement('meta');
      mobileOptimized.setAttribute('name', 'mobile-web-app-capable');
      document.head.appendChild(mobileOptimized);
    }
    mobileOptimized.setAttribute('content', 'yes');
  }, []);

  return null;
}
