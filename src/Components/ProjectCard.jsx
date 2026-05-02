import React from 'react';

export default function ProjectCard({ title, description, link, image, tags }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-0 card-hover transition">
        <img src={image} className="card-img-top" alt={title} style={{ height: '200px', objectFit: 'cover' }} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold">{title}</h5>
          <p className="card-text text-muted flex-grow-1">{description}</p>
          <div className="mb-3">
            {tags.map(tag => (
              <span key={tag} className="badge bg-primary me-1">{tag}</span>
            ))}
          </div>
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary w-100">
            View Source Code
          </a>
        </div>
      </div>
    </div>
  );
}