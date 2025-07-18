
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const ResumeRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/resume', { replace: true });
  }, [navigate]);

  return null;
};
