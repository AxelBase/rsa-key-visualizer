<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';

  let isDropdownOpen = false;
  let currentTheme = 'light';

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function toggleTheme() {
    currentTheme = document.body.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    document.body.dataset.bsTheme = currentTheme;
  }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1050;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center">
    
    <div class="d-flex align-items-center gap-2 gap-md-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="nav-logo" />
        <span class="fw-bold fs-5 brand-text">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-3 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2 glass" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount crypto-link"
            >
              Buy via Crypto (BTC)
            </a>
          </div>
        {/if}
      </div>

      <button class="theme-toggle" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {currentTheme === 'light' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}"></i>
      </button>
    </div>

    <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
      <li><a class="nav-link-bubbly" href="{base}/">Home</a></li>
      <li><a class="nav-link-bubbly" href="{base}/#about">About</a></li>
      <li><a class="nav-link-bubbly" href="{base}/#how-to">How to use</a></li>
      <li><a class="nav-link-bubbly" href="{base}/#faq">FAQ</a></li>
      <li><a class="btn btn-primary ms-2 rounded-pill px-4" href="{base}/blog">Blog</a></li>
    </ul>

    <button aria-label="menu" class="d-lg-none border-0 bg-transparent text-primary fs-2">
      <i class="bi bi-list"></i>
    </button>
  </nav>
</header>

<main class="pt-5 mt-4">
  <slot />
</main>

<footer class="relative p-3" style="pointer-events: none;">
  <div class="container glass rounded-pill py-2 px-4 d-flex justify-content-between align-items-center small shadow-sm" style="pointer-events: auto;">
    <span class="text-muted">© {new Date().getFullYear()} AxelBase RSA Key Visualizer</span>
    <div class="d-flex gap-3">
      <a href="{base}/privacy" class="footer-link">Privacy</a>
      <a href="{base}/terms" class="footer-link">Terms</a>
    </div>
  </div>
</footer>

<style>
  .nav-logo { height: 32px; transition: 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  .logo-group:hover .nav-logo { transform: rotate(15deg) scale(1.2); }
  .brand-text { color: var(--color-text-main); font-family: 'Poppins', sans-serif; }

  /* Bubbly Coffee Button using Curry Colors */
  .bmac-button {
    background: var(--brand-curry);
    font-size: 0.85rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    background: var(--brand-curry-pale);
    color: var(--brand-curry) !important;
    transform: translateY(-1px);
    box-shadow: 0 5px 15px rgba(157, 145, 1, 0.2);
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 220px;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--glass-border);
    z-index: 1000;
    padding: 8px;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 15px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    border-radius: 10px;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(157, 145, 1, 0.1);
    color: var(--brand-curry);
    padding-left: 20px;
  }

  .bmac-dropdown .amount {
    font-weight: 800;
    color: var(--brand-curry);
  }

  .bmac-dropdown .custom-amount {
    border-top: 1px solid var(--glass-border);
    margin-top: 5px;
    justify-content: center !important;
  }

  .crypto-link {
    font-size: 0.8rem !important;
    opacity: 0.8;
  }

  .theme-toggle {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    color: var(--brand-curry);
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
  }
  .theme-toggle:hover { transform: rotate(20deg); background: var(--brand-curry); color: white; }

  .nav-link-bubbly {
    padding: 8px 16px;
    color: var(--color-text-muted);
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
    border-radius: 50px;
  }
  .nav-link-bubbly:hover { color: var(--brand-curry); background: rgba(157, 145, 1, 0.05); }

  .footer-link { text-decoration: none; color: var(--color-text-muted); transition: 0.3s; }
  .footer-link:hover { color: var(--brand-curry); }
</style>