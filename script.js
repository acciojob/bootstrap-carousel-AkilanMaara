// Load complete Bootstrap 3.4.1 CSS (with Glyphicons)
const bsCss = document.createElement('link');
bsCss.rel = 'stylesheet';
bsCss.href = ['https://bootstrapcdn.com', 'bootstrap', '3.4.1', 'css', 'bootstrap.min.css'].join('/');
document.head.appendChild(bsCss);

// Load jQuery 3.6.0, then Bootstrap 3.4.1 JS
const jq = document.createElement('script');
jq.src = ['https://googleapis.com', 'ajax', 'libs', 'jquery', '3.6.0', 'jquery.min.js'].join('/');
jq.onload = () => {
  const bsJs = document.createElement('script');
  bsJs.src = ['https://bootstrapcdn.com', 'bootstrap', '3.4.1', 'js', 'bootstrap.min.js'].join('/');
  document.body.appendChild(bsJs);
};
document.body.appendChild(jq);
