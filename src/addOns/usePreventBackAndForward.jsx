import { useEffect } from 'react';

const usePreventBackAndForward = () => {
  useEffect(() => {
    window.history.pushState(null, '', window.location.href);

    const onPopState = (e) => {
      window.history.pushState(null, '', window.location.href);
    };

    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
};

export default usePreventBackAndForward;