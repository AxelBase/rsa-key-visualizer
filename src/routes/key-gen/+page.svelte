<script>
  import { base } from '$app/paths';
  import { generateKeyPair, isPrime } from '$lib/rsa-core.js';
  import { fly, fade } from 'svelte/transition';

  let p = '';
  let q = '';
  let result = null;
  let error = '';

  function handleGenerate() {
    error = '';
    result = null;
    try {
      if (!p || !q) throw new Error('Please enter both p and q.');
      const pBig = BigInt(p);
      const qBig = BigInt(q);
      if (!isPrime(pBig) || !isPrime(qBig)) throw new Error('Both numbers must be prime.');
      result = generateKeyPair(p, q);
    } catch (e) {
      error = e.message;
    }
  }
</script>

<div class="container mt-4 mb-5" in:fly={{ y: 30, duration: 800 }}>
  <a href="{base}/" class="btn-back-glass mb-4 shadow-sm">
    <i class="bi bi-arrow-left"></i>
    <span>Back to Home</span>
  </a>

  <div class="glass-card glass overflow-hidden border-0">
    <div class="card-header-curry py-4 text-center">
      <h2 class="m-0 fw-bold text-white">Key Generation</h2>
      <p class="m-0 text-white-50">Visualizing the RSA algorithm foundation</p>
    </div>
    
    <div class="card-body p-4 p-md-5">
      <form on:submit|preventDefault={handleGenerate} class="row g-4">
        <div class="col-md-6">
          <label for="p-input" class="form-label fw-bold">Prime Number ($p$)</label>
          <input type="number" id="p-input" class="form-control bubbly-input" bind:value={p} min="2" placeholder="e.g. 61" required />
        </div>
        <div class="col-md-6">
          <label for="q-input" class="form-label fw-bold">Prime Number ($q$)</label>
          <input type="number" id="q-input" class="form-control bubbly-input" bind:value={q} min="2" placeholder="e.g. 53" required />
        </div>
        <div class="col-12 text-center mt-4">
          <button type="submit" class="btn btn-primary btn-lg px-5 py-3">
            <i class="bi bi-gear-fill me-2"></i>Generate Keys
          </button>
        </div>
      </form>

      {#if error}
        <div class="alert alert-danger mt-4 rounded-4 border-0 shadow-sm" in:fade>
          <i class="bi bi-exclamation-triangle-fill me-2"></i>{error}
        </div>
      {/if}

      {#if result}
        <div class="mt-5 pt-4 border-top" in:fly={{ y: 40, duration: 600 }}>
          <h4 class="fw-bold mb-4 text-gradient">Visualizing the Math</h4>
          
          <div class="steps-grid">
            <div class="step-glass" in:fly={{ x: -20, delay: 100 }}>
              <span class="step-dot">1</span>
              <div>
                <small class="text-muted uppercase fw-bold ls-1">Modulus</small>
                <p class="m-0 fs-5">{'$n = p \\times q = '}{result.n}</p>
              </div>
            </div>

            <div class="step-glass" in:fly={{ x: -20, delay: 200 }}>
              <span class="step-dot">2</span>
              <div>
                <small class="text-muted uppercase fw-bold ls-1">Euler's Totient</small>
                <p class="m-0 fs-5">{'$\\phi(n) = '}{result.phi}</p>
              </div>
            </div>

            <div class="step-glass" in:fly={{ x: -20, delay: 300 }}>
              <span class="step-dot">3</span>
              <div>
                <small class="text-muted uppercase fw-bold ls-1">Public Exponent</small>
                <p class="m-0 fs-5">{'$e = '}{result.e}</p>
              </div>
            </div>

            <div class="step-glass" in:fly={{ x: -20, delay: 400 }}>
              <span class="step-dot">4</span>
              <div>
                <small class="text-muted uppercase fw-bold ls-1">Private Exponent</small>
                <p class="m-0 fs-5">{'$d = '}{result.d}</p>
              </div>
            </div>
          </div>

          <div class="row g-3 mt-4">
            <div class="col-md-6" in:fade={{ delay: 500 }}>
              <div class="key-pill public">
                <span class="badge bg-success mb-2">Public Key</span><br/>
                <code>({result.n}, {result.e})</code>
              </div>
            </div>
            <div class="col-md-6" in:fade={{ delay: 600 }}>
              <div class="key-pill private">
                <span class="badge bg-danger mb-2">Private Key</span><br/>
                <code>({result.n}, {result.d})</code>
              </div>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
  .btn-back-glass {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 20px;
    background: var(--glass-bg);
    backdrop-filter: blur(10px);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    color: var(--color-text-main);
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  .btn-back-glass:hover { transform: translateX(-5px); background: var(--brand-curry); color: white; }
  .card-header-curry { background: var(--brand-curry); }
  .steps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 15px; }
  .step-glass {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    background: rgba(157, 145, 1, 0.05);
    border-radius: 20px;
    border: 1px solid var(--glass-border);
    transition: 0.3s;
  }
  .step-glass:hover { transform: translateY(-5px); background: var(--glass-bg); box-shadow: var(--glass-shadow); }
  .step-dot {
    width: 35px;
    height: 35px;
    background: var(--brand-curry);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    flex-shrink: 0;
  }
  .key-pill {
    padding: 25px;
    border-radius: 24px;
    text-align: center;
    border: 2px dashed var(--glass-border);
    transition: 0.3s;
  }
  .key-pill:hover { border-style: solid; border-color: var(--brand-curry); transform: scale(1.02); }
  .key-pill code { font-size: 1.2rem; color: var(--color-text-main); }
  .ls-1 { letter-spacing: 1px; }
  .uppercase { text-transform: uppercase; }
</style>