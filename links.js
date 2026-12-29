// Keep the guide open when launching an experiment.
for (const link of document.querySelectorAll('a[href^="app/"]')) {
  link.target = '_blank';
  link.rel = 'noopener';
}
