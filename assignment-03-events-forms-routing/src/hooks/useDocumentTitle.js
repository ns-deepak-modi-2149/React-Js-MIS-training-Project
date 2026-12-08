import { useEffect } from 'react';

const APP_NAME = 'Assignment 3';

/** Sets the browser tab title for the current page (helps users & screen readers). */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}
