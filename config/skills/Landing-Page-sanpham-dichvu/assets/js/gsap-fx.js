(function (global) {
  'use strict';

  function bootGsapFx() {
    if (!global.gsap) return;
    var gsap = global.gsap;
    var ScrollTrigger = global.ScrollTrigger;
    var Flip = global.Flip;
    var ScrollToPlugin = global.ScrollToPlugin;
    var DrawSVGPlugin = global.DrawSVGPlugin;

    var plugins = [];
    if (ScrollTrigger) plugins.push(ScrollTrigger);
    if (Flip) plugins.push(Flip);
    if (ScrollToPlugin) plugins.push(ScrollToPlugin);
    if (DrawSVGPlugin) plugins.push(DrawSVGPlugin);
    if (plugins.length > 0) {
      gsap.registerPlugin.apply(gsap, plugins);
    }

    var mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', function () {
      /* =========================================================
         0. VANTA.JS WEBGL FOG HERO EFFECT (LIVE 3-SLIDE COLOR MORPH)
         ========================================================= */
      var vantaEl = document.getElementById('vanta-hero-fog');
      var vantaFogInstance = null;
      var VANTA_SLIDE_PRESETS = [
        {
          baseColor: 0x030b18,
          lowlightColor: 0x071d35,
          midtoneColor: 0x1464e8,
          highlightColor: 0x43d7ec,
          blurFactor: 0.62,
          speed: 1.35,
          zoom: 1.05
        },
        {
          baseColor: 0x030b18,
          lowlightColor: 0x102f60,
          midtoneColor: 0x6d28d9,
          highlightColor: 0x43d7ec,
          blurFactor: 0.64,
          speed: 1.45,
          zoom: 1.08
        },
        {
          baseColor: 0x030b18,
          lowlightColor: 0x071d35,
          midtoneColor: 0x1464e8,
          highlightColor: 0x8b5cf6,
          blurFactor: 0.60,
          speed: 1.30,
          zoom: 1.04
        }
      ];

      if (vantaEl && global.VANTA && typeof global.VANTA.FOG === 'function' && global.THREE) {
        try {
          var p0 = VANTA_SLIDE_PRESETS[0];
          vantaFogInstance = global.VANTA.FOG({
            el: vantaEl,
            THREE: global.THREE,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 280.0,
            minWidth: 280.0,
            highlightColor: p0.highlightColor,
            midtoneColor: p0.midtoneColor,
            lowlightColor: p0.lowlightColor,
            baseColor: p0.baseColor,
            blurFactor: p0.blurFactor,
            speed: p0.speed,
            zoom: p0.zoom
          });
          global.__NPM_VANTA_FOG__ = true;
        } catch (err) {
          global.__NPM_VANTA_FOG__ = false;
        }
      }

      /* =========================================================
         1. GSAP quickTo() LUMINOUS CURSOR SPOTLIGHT AURA (DESKTOP)
         ========================================================= */
      var isFinePointer = global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (isFinePointer) {
        var aura = document.getElementById('gsap-cursor-aura');
        if (!aura) {
          aura = document.createElement('div');
          aura.id = 'gsap-cursor-aura';
          aura.className = 'gsap-cursor-aura';
          aura.setAttribute('aria-hidden', 'true');
          document.body.appendChild(aura);
        }

        gsap.set(aura, { xPercent: -50, yPercent: -50, x: -200, y: -200, opacity: 0 });
        var xTo = gsap.quickTo(aura, 'x', { duration: 0.48, ease: 'power3.out' });
        var yTo = gsap.quickTo(aura, 'y', { duration: 0.48, ease: 'power3.out' });
        var auraShown = false;

        document.addEventListener('pointermove', function (e) {
          if (!auraShown) {
            auraShown = true;
            gsap.to(aura, { opacity: 1, duration: 0.4, ease: 'power2.out' });
          }
          xTo(e.clientX);
          yTo(e.clientY);
        }, { passive: true });

        document.addEventListener('pointerleave', function () {
          auraShown = false;
          gsap.to(aura, { opacity: 0, duration: 0.35 });
        });

        document.querySelectorAll('.btn, .gallery-card, .session-visual-banner, .hero-slide-tab, .deliverable-card, .cta-btn-shimmer, .cta-btn-glass, .cta-mode-chip').forEach(function (el) {
          el.addEventListener('pointerenter', function () {
            gsap.to(aura, { scale: 1.45, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
          });
          el.addEventListener('pointerleave', function () {
            gsap.to(aura, { scale: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
          });
        });
      }

      /* =========================================================
         2. GSAP TIMELINE HERO SLIDE CHOREOGRAPHY (SLIDES 01-03)
         ========================================================= */
      function animateHeroSlideEntrance(slideEl) {
        if (!slideEl) return;
        var targets = slideEl.querySelectorAll('.eyebrow, h1, .hero-slide-heading, .hero-subtitle, .hero-actions, .hero-metrics, .hero-slide-chips, .hero-photo-frame, .proof-card, .hero-thumb-tile');
        if (!targets.length) return;
        gsap.killTweensOf(targets);
        gsap.fromTo(
          targets,
          { y: 18, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            overwrite: 'auto'
          }
        );
      }

      global.addEventListener('npm:heroslidechange', function (ev) {
        var idx = ev && ev.detail ? ev.detail.index : 0;
        var activeSlide = document.getElementById('hero-slide-' + idx);
        if (activeSlide) {
          animateHeroSlideEntrance(activeSlide);
        }
        if (vantaFogInstance && typeof vantaFogInstance.setOptions === 'function') {
          var preset = VANTA_SLIDE_PRESETS[idx % VANTA_SLIDE_PRESETS.length];
          if (preset) {
            try { vantaFogInstance.setOptions(preset); } catch (e) {}
          }
        }
      });

      /* Subtle weightless ambient float on Hero visual bento tiles (Desktop >= 1024px) */
      if (global.innerWidth >= 1024) {
        gsap.to('.hero-thumb-tile', {
          y: -4,
          duration: 3.0,
          ease: 'sine.inOut',
          stagger: { each: 0.4, repeat: -1, yoyo: true }
        });
      }

      /* =========================================================
         3. GSAP ScrollTrigger PARALLAX SCRUB & SECTION REVEALS
         ========================================================= */
      if (ScrollTrigger) {
        /* 3a. Liquid Scrub Parallax on 4 Custom 3D AI Session Visuals + Instructor Portrait */
        if (global.innerWidth >= 1024) {
          gsap.utils.toArray('.session-visual-media img, .instructor-photo img').forEach(function (img) {
            gsap.fromTo(
              img,
              { yPercent: -5, scale: 1.09 },
              {
                yPercent: 5,
                scale: 1.09,
                ease: 'none',
                scrollTrigger: {
                  trigger: img.closest('.session-visual-media, .instructor-photo') || img,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.9
                }
              }
            );
          });
        }

        /* 3b. Section Headers Crisp Entrance */
        gsap.utils.toArray('.section-header').forEach(function (hdr) {
          var rect = hdr.getBoundingClientRect();
          if (rect.top < global.innerHeight * 0.95) return;
          gsap.fromTo(
            hdr.children,
            { y: 24, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: hdr,
                start: 'top 92%',
                once: true,
                fastScrollEnd: true
              }
            }
          );
        });

        /* 3c. Diagnostic Box & Process Panel Elevation Entrance */
        gsap.utils.toArray('.diagnostic-box, .process-panel, .depth-deck-showcase, .transparent-notice').forEach(function (box) {
          var rect = box.getBoundingClientRect();
          if (rect.top < global.innerHeight * 0.95) return;
          gsap.fromTo(
            box,
            { y: 28, scale: 0.985, opacity: 0.2 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.72,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: box,
                start: 'top 92%',
                once: true,
                fastScrollEnd: true
              }
            }
          );
        });

        /* =========================================================
           4. GSAP DrawSVGPlugin STROKE DRAWING ON SCROLL
           ========================================================= */
        if (DrawSVGPlugin) {
          var outcomeChecks = gsap.utils.toArray('.outcome-check svg polyline');
          if (outcomeChecks.length > 0) {
            gsap.fromTo(
              outcomeChecks,
              { drawSVG: '0%' },
              {
                drawSVG: '100%',
                duration: 0.65,
                stagger: 0.07,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: '.outcomes-grid',
                  start: 'top 88%',
                  once: true,
                  fastScrollEnd: true
                }
              }
            );
          }

          var roleStrokes = gsap.utils.toArray('.role-icon svg path, .role-icon svg circle, .role-icon svg rect, .role-icon svg polyline, .role-icon svg line');
          if (roleStrokes.length > 0) {
            gsap.fromTo(
              roleStrokes,
              { drawSVG: '0%' },
              {
                drawSVG: '100%',
                duration: 0.85,
                stagger: 0.03,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: '.roles-grid',
                  start: 'top 88%',
                  once: true,
                  fastScrollEnd: true
                }
              }
            );
          }
        }
      }

      /* =========================================================
         5. GSAP Flip LAYOUT MORPH ON SYLLABUS FILTER TABS
         ========================================================= */
      if (Flip) {
        global.NPM_GSAP_FLIP_SYLLABUS = function (applyDomChangeFn) {
          var targets = gsap.utils.toArray('.session-group');
          var state = Flip.getState(targets);
          applyDomChangeFn();
          Flip.from(state, {
            duration: 0.52,
            ease: 'power3.out',
            stagger: 0.05,
            simple: true,
            onEnter: function (els) {
              return gsap.fromTo(els, { opacity: 0, y: 20, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' });
            },
            onComplete: function () {
              if (ScrollTrigger) ScrollTrigger.refresh();
            }
          });
        };
      }

      /* =========================================================
         6. GSAP ScrollToPlugin SMOOTH ANCHOR GLIDE + ELASTIC ICON POP
         ========================================================= */
      function smoothGlideTo(targetEl, offsetY) {
        if (!targetEl) return;
        var root = document.documentElement;
        var prevBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        gsap.to(global, {
          duration: 0.78,
          scrollTo: { y: targetEl, offsetY: offsetY, autoKill: false },
          ease: 'power3.inOut',
          overwrite: 'auto',
          onComplete: function () {
            root.style.scrollBehavior = prevBehavior;
          }
        });
      }

      if (ScrollToPlugin) {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
          if (anchor.hasAttribute('data-cta-form')) return;
          anchor.addEventListener('click', function (e) {
            var href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            var target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            smoothGlideTo(target, href === '#top' ? 0 : 84);
          });
        });
      }

      if (isFinePointer) {
        document.querySelectorAll('.outcome-card, .role-card, .deliverable-card, .process-step').forEach(function (card) {
          var badge = card.querySelector('.outcome-check, .role-icon, .deliverable-index, .process-step-num');
          if (!badge) return;
          card.addEventListener('pointerenter', function () {
            gsap.to(badge, { scale: 1.1, rotation: -3, duration: 0.34, ease: 'back.out(2.2)', overwrite: 'auto' });
          });
          card.addEventListener('pointerleave', function () {
            gsap.to(badge, { scale: 1, rotation: 0, duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
          });
        });
      }

      /* =========================================================
         7. INTERSPERSED CTA BANNERS FX (SPOTLIGHT + 3D TILT + PARALLAX + FLOAT)
         ========================================================= */
      var ctaBanners = gsap.utils.toArray('.cta-banner-card');
      if (ctaBanners.length > 0) {
        if (ScrollTrigger) {
          ctaBanners.forEach(function (card) {
            var copyEls = card.querySelectorAll('.cta-live-badge, .cta-banner-title, .cta-banner-desc, .cta-proof-pills, .cta-mode-chips, .cta-banner-actions');
            var visualEl = card.querySelector('.cta-banner-visual');
            var tl = gsap.timeline({
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
                fastScrollEnd: true
              }
            });
            tl.fromTo(
              card,
              { y: 28, scale: 0.985, opacity: 0.25 },
              { y: 0, scale: 1, opacity: 1, duration: 0.68, ease: 'power3.out', clearProps: 'transform,opacity' }
            );
            if (copyEls.length > 0) {
              tl.fromTo(
                copyEls,
                { y: 18, opacity: 0.2 },
                { y: 0, opacity: 1, duration: 0.54, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' },
                '-=0.45'
              );
            }
            if (visualEl) {
              tl.fromTo(
                visualEl,
                { y: 22, scale: 0.96, opacity: 0.25 },
                { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
                '-=0.48'
              );
            }
          });

          if (global.innerWidth >= 1024) {
            gsap.utils.toArray('.cta-visual-frame img').forEach(function (img) {
              gsap.fromTo(
                img,
                { yPercent: -4, scale: 1.08 },
                {
                  yPercent: 4,
                  scale: 1.08,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: img.closest('.cta-banner-card') || img.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.9
                  }
                }
              );
            });
          }
        }

        /* Subtle weightless float on CTA floating badges & inset cards (Desktop) */
        if (global.innerWidth >= 960) {
          gsap.to('.cta-float-badge', {
            y: -6,
            duration: 2.8,
            ease: 'sine.inOut',
            stagger: { each: 0.5, repeat: -1, yoyo: true }
          });
          gsap.to('.cta-visual-inset', {
            y: -5,
            duration: 3.3,
            ease: 'sine.inOut',
            stagger: { each: 0.6, repeat: -1, yoyo: true }
          });
        }

        /* Interactive Cursor Spotlight & 3D Depth Tilt on Desktop Fine Pointer */
        if (isFinePointer) {
          ctaBanners.forEach(function (card) {
            var visual = card.querySelector('[data-cta-tilt]');
            var inset = card.querySelector('.cta-visual-inset');
            var badge = card.querySelector('.cta-float-badge');

            card.addEventListener('pointermove', function (e) {
              var rect = card.getBoundingClientRect();
              var px = ((e.clientX - rect.left) / rect.width) * 100;
              var py = ((e.clientY - rect.top) / rect.height) * 100;
              card.style.setProperty('--cta-mx', px.toFixed(2) + '%');
              card.style.setProperty('--cta-my', py.toFixed(2) + '%');

              if (visual) {
                var nx = (px - 50) / 50;
                var ny = (py - 50) / 50;
                gsap.to(visual, {
                  rotateY: nx * 5,
                  rotateX: -ny * 4,
                  duration: 0.42,
                  ease: 'power2.out',
                  overwrite: 'auto'
                });
                if (inset) {
                  gsap.to(inset, { x: nx * 8, y: ny * 6, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
                }
                if (badge) {
                  gsap.to(badge, { x: -nx * 6, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
                }
              }
            }, { passive: true });

            card.addEventListener('pointerleave', function () {
              card.style.setProperty('--cta-mx', '50%');
              card.style.setProperty('--cta-my', '50%');
              if (visual) {
                gsap.to(visual, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
              }
              if (inset) {
                gsap.to(inset, { x: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
              }
              if (badge) {
                gsap.to(badge, { x: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
              }
            });
          });

          /* Magnetic pull on primary shimmer CTA buttons */
          document.querySelectorAll('.cta-btn-shimmer').forEach(function (btn) {
            btn.addEventListener('pointermove', function (e) {
              var r = btn.getBoundingClientRect();
              var dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
              var dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
              gsap.to(btn, { x: dx, y: dy, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
            });
            btn.addEventListener('pointerleave', function () {
              gsap.to(btn, { x: 0, y: 0, duration: 0.42, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
            });
          });
        }
      }

      /* Refresh ScrollTrigger cleanly whenever language switches (VI / EN / ZH) or fonts settle */
      if (ScrollTrigger) {
        var refreshTimer = null;
        function scheduleRefresh() {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshTimer = setTimeout(function () {
            ScrollTrigger.refresh();
          }, 140);
        }
        global.addEventListener('npm:langchange', scheduleRefresh);
        global.addEventListener('load', scheduleRefresh);
      }
    });

    /* =========================================================
       8. CTA BANNER -> SMART FORM PULSE & MODE QUICK-SELECT (ALWAYS ACTIVE)
       ========================================================= */
    function focusRegistrationForm(preferredMode) {
      var formSection = document.getElementById('form');
      var formCard = document.querySelector('#form .form-card');
      var modeSelect = document.getElementById('training_mode');
      var nameInput = document.getElementById('full_name');

      if (preferredMode && modeSelect) {
        modeSelect.value = preferredMode;
        modeSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }

      if (formSection) {
        if (global.gsap && ScrollToPlugin && (!global.matchMedia || !global.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          var rootEl = document.documentElement;
          var prevSB = rootEl.style.scrollBehavior;
          rootEl.style.scrollBehavior = 'auto';
          gsap.to(global, {
            duration: 0.8,
            scrollTo: { y: formSection, offsetY: 84, autoKill: false },
            ease: 'power3.inOut',
            overwrite: 'auto',
            onComplete: function () {
              rootEl.style.scrollBehavior = prevSB;
            }
          });
        } else {
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      if (formCard) {
        formCard.classList.remove('is-cta-focused');
        void formCard.offsetWidth;
        formCard.classList.add('is-cta-focused');
        setTimeout(function () {
          formCard.classList.remove('is-cta-focused');
        }, 2800);
      }

      if (nameInput) {
        setTimeout(function () {
          try { nameInput.focus({ preventScroll: true }); } catch (e) {}
        }, 700);
      }
    }

    document.querySelectorAll('[data-cta-form]').forEach(function (ctaLink) {
      ctaLink.addEventListener('click', function (e) {
        e.preventDefault();
        focusRegistrationForm(null);
      });
    });

    document.querySelectorAll('[data-cta-mode]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var mode = chip.getAttribute('data-cta-mode');
        focusRegistrationForm(mode);
      });
    });

    global.__NPM_GSAP_READY__ = {
      version: gsap.version || '3.15.1',
      ctaBanners: document.querySelectorAll('.cta-banner-card').length,
      plugins: {
        ScrollTrigger: !!ScrollTrigger,
        Flip: !!Flip,
        ScrollToPlugin: !!ScrollToPlugin,
        DrawSVGPlugin: !!DrawSVGPlugin
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootGsapFx);
  } else {
    bootGsapFx();
  }
})(window);
