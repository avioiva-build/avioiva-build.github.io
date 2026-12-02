/* AVIOIVA public YouTube feed renderer. Video titles are rendered as text, never HTML. */
(function () {
  'use strict';

  var DATA_URL = 'data/youtube-videos.json';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function dateLabel(value) {
    if (!value) return '';
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    var locale = document.documentElement.lang === 'bn' ? 'bn-BD' : 'en-US';
    return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
  }

  function videoCard(video) {
    var card = el('article', 'video-card');
    var link = el('a', 'video-thumb');
    link.href = video.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Watch: ' + video.title);

    var image = document.createElement('img');
    image.src = video.thumbnail;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', function () {
      image.remove();
      link.classList.add('thumb-unavailable');
    }, { once: true });
    link.appendChild(image);

    var play = el('span', 'video-play', '▶');
    play.setAttribute('aria-hidden', 'true');
    link.appendChild(play);

    var body = el('div', 'video-card-body');
    var title = el('h3', 'video-title');
    var titleLink = el('a', '', video.title);
    titleLink.href = video.url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener noreferrer';
    body.appendChild(title.appendChild(titleLink).parentNode);

    var published = dateLabel(video.published);
    if (published) body.appendChild(el('p', 'video-date', published));
    card.appendChild(link);
    card.appendChild(body);
    return card;
  }

  function render(container, channel, compact) {
    container.replaceChildren();
    var videos = (channel.videos || []).slice(0, compact ? 2 : 2);
    if (!videos.length) {
      container.appendChild(el('p', 'video-empty', document.documentElement.lang === 'bn'
        ? 'নতুন ভিডিও প্রকাশিত হলে এখানে দেখা যাবে।'
        : 'New uploads will appear here when they are published.'));
      return;
    }
    var grid = el('div', 'video-grid');
    videos.forEach(function (video) { grid.appendChild(videoCard(video)); });
    container.appendChild(grid);
  }

  function showError() {
    document.querySelectorAll('[data-video-feed]').forEach(function (node) {
      node.textContent = document.documentElement.lang === 'bn'
        ? 'ভিডিও ফিড এখন লোড করা যাচ্ছে না। পরে আবার চেষ্টা করুন।'
        : 'The video feed is temporarily unavailable. Please check back soon.';
    });
  }

  fetch(DATA_URL, { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('Feed request failed');
      return response.json();
    })
    .then(function (data) {
      var channels = data.channels || [];
      document.querySelectorAll('[data-video-feed]').forEach(function (container) {
        var channel = channels.find(function (item) { return item.key === container.getAttribute('data-video-feed'); });
        if (channel) render(container, channel, container.hasAttribute('data-compact'));
        else container.textContent = document.documentElement.lang === 'bn'
          ? 'এই চ্যানেলের ভিডিও এখন পাওয়া যাচ্ছে না।'
          : 'Videos for this channel are not available yet.';
      });
      var updated = document.querySelector('[data-feed-updated]');
      if (updated && data.generatedAt) {
        var label = dateLabel(data.generatedAt);
        updated.textContent = label
          ? (document.documentElement.lang === 'bn' ? 'সর্বশেষ আপডেট: ' : 'Feed updated: ') + label
          : '';
      }
    })
    .catch(showError);
})();
