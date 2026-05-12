'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    $: any;
    jQuery: any;
  }
}

export default function ClientScripts() {
  useEffect(() => {
    const $ = window.$;
    if (!$) return;

    // Preloader
    $(window).on('load', function () {
      $('#preload').fadeOut(500);
    });
    // If page already loaded (Next.js hydration), fade out immediately
    if (document.readyState === 'complete') {
      $('#preload').fadeOut(500);
    }

    // jQuery UI datepicker
    $('#datepicker').datepicker();

    // jQuery UI selectmenu
    $('#person').selectmenu();
    $('#time').selectmenu();

    // Menu tabs — assign data-tab attributes
    $('#menu .header-menu-list .menu-list ul li:first-child a').addClass('active');
    $('#menu .header-menu-list .menu-list ul li a').click(function (this: HTMLElement) {
      $('#menu .header-menu-list .menu-list ul li a').removeClass('active');
      $(this).addClass('active');
    });

    $('.menu-item > .item-list').not(':first-of-type').hide();
    $('.menu-list ul li a').click(function (e: Event) {
      e.preventDefault();
    });
    $('.menu-list ul li').each(function (this: HTMLElement, i: number) {
      $(this).attr('data-tab', 'tab' + i);
    });
    $('.menu-item > .item-list').each(function (this: HTMLElement, i: number) {
      $(this).attr('data-tab', 'tab' + i);
    });
    $('.menu-list ul li').on('click', function (this: HTMLElement) {
      const datatab = $(this).data('tab');
      $('.menu-list ul li').removeClass('active');
      $(this).addClass('active');
      $('.menu-item > .item-list').hide();
      $('.menu-item > .item-list[data-tab=' + datatab + ']').show();
    });

    // Counter animation
    $('.counter').counterUp({ delay: 10, time: 1000 });

    // Owl Carousel — testimonials
    $('#owl-testimonals').owlCarousel({
      loop: true,
      margin: 30,
      nav: true,
      dots: false,
      autoplay: true,
      navText: ['<i class="fas fa-long-arrow-alt-left"></i>', '<i class="fas fa-long-arrow-alt-right"></i>'],
      smartSpeed: 2000,
      autoplayHoverPause: true,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 3 },
      },
    });

    // Owl Carousel — chefs
    $('#owl-chefs').owlCarousel({
      loop: true,
      margin: 30,
      nav: false,
      dots: false,
      autoplay: true,
      smartSpeed: 2000,
      autoplayHoverPause: true,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 4 },
      },
    });

    // Magnific Popup
    $('.image-popup-vertical-fit').magnificPopup({
      type: 'image',
      closeOnContentClick: true,
      mainClass: 'mfp-img-mobile',
      image: { verticalFit: true },
    });
    $('.image-popup-fit-width').magnificPopup({
      type: 'image',
      closeOnContentClick: true,
      image: { verticalFit: false },
    });
    $('.image-popup-no-margins').magnificPopup({
      type: 'image',
      closeOnContentClick: true,
      closeBtnInside: false,
      fixedContentPos: true,
      mainClass: 'mfp-no-margins mfp-with-zoom',
      image: { verticalFit: true },
      zoom: { enabled: true, duration: 300 },
    });

    // Smooth scroll
    $('.header-menu li a[href*=\\#], .popup, #logo').on('click', function (this: HTMLElement, e: Event) {
      const anchor = $(this);
      const href = anchor.attr('href') || '';
      if (!href.startsWith('#') || href === '#') {
        return;
      }

      const target = $(href);
      if (target.length) {
        $('html, body').stop().animate({ scrollTop: target.offset().top }, 800);
        e.preventDefault();
        return false;
      }
    });

    // Fixed menu on scroll
    $(window).scroll(function () {
      const headerTop = $('.header-top').height();
      if ($(window).scrollTop() >= headerTop) {
        $('.header-bottom').addClass('fixedmenu');
      } else {
        $('.header-bottom').removeClass('fixedmenu');
      }
    });

    // Scroll-to-top button
    $('#link-top').hide();
    $('#link-top').click(function () {
      $('body,html').animate({ scrollTop: 0 }, 800);
      return false;
    });
    $(window).scroll(function () {
      if (($(window).scrollTop() as number) > 50) {
        $('#link-top').fadeIn();
      } else {
        $('#link-top').fadeOut();
      }
    });

    // Mobile menu
    $('#openmenu').click(function (e: Event) {
      e.preventDefault();
      $('.flex-row.nav').animate({ left: 0 }, 500);
    });
    $('#closemenu').click(function (e: Event) {
      e.preventDefault();
      $('.flex-row.nav').animate({ left: '-300px' }, 500);
    });
    // Close mobile menu on nav link click
    $('.header-menu li a[href*=\\#], .nav .popup').on('click', function () {
      $('.flex-row.nav').animate({ left: '-300px' }, 500);
    });
  }, []);

  return null;
}
