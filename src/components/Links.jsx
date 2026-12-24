import React from 'react';

const Links = ({ links, about, className = '' }) => (
  <p className={`flex flex-wrap gap-x-6 ${className}`}>
    {links.map((l) => (
      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link">
        {l.label}
        {about && <span className="sr-only">: {about}</span>}
      </a>
    ))}
  </p>
);

export default Links;
