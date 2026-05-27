'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function HomePage() {
  const searchParams = useSearchParams();
  const [comment, setComment] = useState('');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      document.getElementById('search-results')!.innerHTML = q;
    }
  }, [searchParams]);

  return (
    <div>
      <div id="search-results"></div>
      <div dangerouslySetInnerHTML={{ __html: comment }} />
      <textarea onChange={(e) => setComment(e.target.value)} />
    </div>
  );
}
