(function () {
  'use strict';

  var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var section    = document.querySelector('.quoter');
  var leftCol    = document.querySelector('.quoter__left');
  var rightCol   = document.querySelector('.quoter__right');
  var checkboxes = document.querySelectorAll('.quoter__checkbox');
  var totalEl    = document.getElementById('quoter-total');
  var totalLabelEl = document.getElementById('quoter-total-label');
  var ctaLink    = document.getElementById('quoter-cta');
  var steps      = document.querySelectorAll('.quoter__step');

  if (!section) return;

  /* Textos según idioma (vienen como data-* desde contacto.astro) */
  var T = section.dataset;

  /* Precio combinado especial cuando se seleccionan ambos Ads */
  var ADS_BUNDLE_PRICE = 2500;

  /* ── 1. Entrada animada ──────────────────────────────────── */
  if (noMotion) {
    if (leftCol)  leftCol.classList.add('is-visible');
    if (rightCol) rightCol.classList.add('is-visible');
  } else {
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (leftCol)  leftCol.classList.add('is-visible');
          if (rightCol) rightCol.classList.add('is-visible');
          obs.disconnect();
        }
      });
    }, { threshold: 0.10 }).observe(section);
  }

  /* ── 2. Calculadora ─────────────────────────────────────── */
  function getSelectedAdsCount() {
    var count = 0;
    checkboxes.forEach(function (cb) {
      if (cb.checked && cb.dataset.group === 'ads') count++;
    });
    return count;
  }

  function calcTotal() {
    var total = 0;
    var adsSelected = getSelectedAdsCount();

    checkboxes.forEach(function (cb) {
      if (!cb.checked) return;

      /* Si ambos Ads están seleccionados, no sumamos cada uno por separado */
      if (cb.dataset.group === 'ads' && adsSelected === 2) return;

      total += parseInt(cb.dataset.price || 0, 10);
    });

    /* Si están ambos, se agrega una sola vez el precio de paquete */
    if (adsSelected === 2) total += ADS_BUNDLE_PRICE;

    return total;
  }

  /* Servicios cobrados en dólares (data-usd), p. ej. CRM GoHighLevel */
  function calcUSD() {
    var usd = 0;
    checkboxes.forEach(function (cb) {
      if (cb.checked) usd += parseInt(cb.dataset.usd || 0, 10);
    });
    return usd;
  }

  function formatMXN(num) {
    return '$' + num.toLocaleString(T.locale || 'es-MX') + ' MXN';
  }

  function updateTotal() {
    var total = calcTotal();
    if (!totalEl) return;

    var hasCustom = Array.from(checkboxes).some(function (cb) {
      return cb.checked && cb.dataset.custom === 'true';
    });

    var adsSelected = getSelectedAdsCount();

    var usd = calcUSD();
    var usdText = usd > 0 ? '$' + usd.toLocaleString(T.locale || 'es-MX') + T.usdSuffix : '';
    if (total === 0 && usd > 0) {
      totalEl.textContent = usdText + (hasCustom ? T.customSuffix : '');
    } else {
      totalEl.textContent = hasCustom && total === 0
        ? T.custom
        : formatMXN(total) + (usdText ? ' + ' + usdText : '') + (hasCustom ? T.customSuffix : '');
    }

    /* Mensaje contextual: si eligió ambos Ads, avisamos del descuento */
    if (totalLabelEl) {
      totalLabelEl.textContent = adsSelected === 2
        ? T.totalLabelBundle
        : T.totalLabel;
    }

    if (!noMotion) {
      totalEl.classList.add('is-bump');
      clearTimeout(totalEl._bumpTimeout);
      totalEl._bumpTimeout = setTimeout(function () {
        totalEl.classList.remove('is-bump');
      }, 220);
    }

    updateCTA();
  }

  checkboxes.forEach(function (cb) {
    cb.addEventListener('change', updateTotal);
  });

  /* ── 3. CTA WhatsApp — mensaje natural ──────────────────── */
  /* Cada checkbox trae su nombre "amigable" en data-friendly (en el orden
     del formulario: web, mantenimiento, ads, CRM, a la medida). */
  function buildNaturalMessage(parts) {
    if (parts.length === 0) return T.msgEmpty;

    var serviceList = parts.length === 1
      ? parts[0]
      : parts.slice(0, -1).join(', ') + T.and + parts[parts.length - 1];

    return T.msgStart + serviceList + T.msgEnd;
  }

  function updateCTA() {
    if (!ctaLink) return;

    var selected = [];
    checkboxes.forEach(function (cb) {
      if (cb.checked) selected.push(cb.dataset.friendly || cb.dataset.label || '');
    });

    var msg = encodeURIComponent(buildNaturalMessage(selected));
    ctaLink.href = 'https://wa.me/526632477816?text=' + msg;
  }

  updateCTA();

  /* ── 4. Pasos — scroll activo ───────────────────────────── */
  if (steps.length && !noMotion) {
    var stepObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('is-active');
      });
    }, { threshold: 0.6, rootMargin: '0px 0px -10% 0px' });

    steps.forEach(function (step) { stepObserver.observe(step); });
  } else {
    steps.forEach(function (s) { s.classList.add('is-active'); });
  }

})();