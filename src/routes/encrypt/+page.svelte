<script>
  import { base } from '$app/paths';
  import { encrypt, decrypt } from '$lib/rsa-core.js';
  import { fly, fade } from 'svelte/transition';

  let encMessage = '', encN = '', encE = '', encResult = null, encError = '';
  let decCipher = '', decN = '', decD = '', decResult = null, decError = '';

  function handleEncrypt() {
    encError = ''; encResult = null;
    try {
      if (!encMessage || !encN || !encE) throw new Error('Fill all fields.');
      const m = BigInt(encMessage), n = BigInt(encN), e = BigInt(encE);
      encResult = { m, c: encrypt(m, e, n), e, n };
    } catch (e) { encError = e.message; }
  }

  function handleDecrypt() {
    decError = ''; decResult = null;
    try {
      if (!decCipher || !decN || !decD) throw new Error('Fill all fields.');
      const c = BigInt(decCipher), n = BigInt(decN), d = BigInt(decD);
      decResult = { c, m: decrypt(c, d, n), d, n };
    } catch (e) { decError = e.message; }
  }
</script>

<div class="container mt-4 mb-5" in:fly={{ y: 30, duration: 800 }}>
  <a href="{base}/" class="btn-back-glass mb-4 shadow-sm">
    <i class="bi bi-arrow-left"></i>
    <span>Back to Home</span>
  </a>

  <div class="row g-4">
    <div class="col-lg-6">
      <div class="glass-card glass h-100 overflow-hidden border-0">
        <div class="card-header-curry py-4 text-center">
          <h3 class="m-0 fw-bold text-white">Encryption</h3>
          <p class="m-0 text-white-50 small">Public Key Power</p>
        </div>
        <div class="card-body p-4 p-md-5">
          <form on:submit|preventDefault={handleEncrypt}>
            <div class="mb-4">
              <label for="enc-m" class="form-label fw-bold">Message ($m$)</label>
              <input type="number" id="enc-m" class="form-control bubbly-input" bind:value={encMessage} placeholder="Value < n" required />
            </div>
            <div class="row g-3 mb-4">
              <div class="col-6">
                <label for="enc-n" class="form-label fw-bold">Modulus ($n$)</label>
                <input type="number" id="enc-n" class="form-control bubbly-input" bind:value={encN} required />
              </div>
              <div class="col-6">
                <label for="enc-e" class="form-label fw-bold">Exponent ($e$)</label>
                <input type="number" id="enc-e" class="form-control bubbly-input" bind:value={encE} required />
              </div>
            </div>
            <button type="submit" class="btn btn-primary w-100 py-3 shadow-sm">
              <i class="bi bi-lock-fill me-2"></i>Encrypt
            </button>
          </form>

          {#if encError}
            <div class="alert alert-danger mt-3 rounded-4 border-0" in:fade>{encError}</div>
          {/if}

          {#if encResult}
            <div class="mt-4 pt-4 border-top" in:fly={{ y: 20 }}>
              <h6 class="text-gradient fw-bold text-uppercase ls-1 small mb-3">Mathematical Result</h6>
              <div class="result-bubble-light p-4 text-center">
                <p class="mb-1 text-muted">{' $c = m^e \\pmod{n}$ '}</p>
                <div class="display-5 fw-bold text-dark">{encResult.c}</div>
              </div>
            </div>
          {/if}
        </div>
      </div>
    </div>

    <div class="col-lg-6">
      <div class="glass-card glass h-100 overflow-hidden border-0">
        <div class="bg-dark py-4 text-center">
          <h3 class="m-0 fw-bold text-white">Decryption</h3>
          <p class="m-0 text-white-50 small">Private Key Privacy</p>
        </div>
        <div class="card-body p-4 p-md-5">
          <form on:submit|preventDefault={handleDecrypt}>
            <div class="mb-4">
              <label for="dec-c" class="form-label fw-bold">Ciphertext ($c$)</label>
              <input type="number" id="dec-c" class="form-control bubbly-input" bind:value={decCipher} required />
            </div>
            <div class="row g-3 mb-4">
              <div class="col-6">
                <label for="dec-n" class="form-label fw-bold">Modulus ($n$)</label>
                <input type="number" id="dec-n" class="form-control bubbly-input" bind:value={decN} required />
              </div>
              <div class="col-6">
                <label for="dec-d" class="form-label fw-bold">Private Key ($d$)</label>
                <input type="number" id="dec-d" class="form-control bubbly-input" bind:value={decD} required />
              </div>
            </div>
            <button type="submit" class="btn btn-dark rounded-pill w-100 py-3 shadow-sm">
              <i class="bi bi-unlock-fill me-2"></i>Decrypt
            </button>
          </form>

          {#if decError}
            <div class="alert alert-danger mt-3 rounded-4 border-0" in:fade>{decError}</div>
          {/if}

          {#if decResult}
            <div class="mt-4 pt-4 border-top" in:fly={{ y: 20 }}>
              <h6 class="text-muted fw-bold text-uppercase ls-1 small mb-3">Original Message</h6>
              <div class="result-bubble-dark p-4 text-center">
                <p class="mb-1 text-white-50">{' $m = c^d \\pmod{n}$ '}</p>
                <div class="display-5 fw-bold text-white">{decResult.m}</div>
              </div>
            </div>
          {/if}
        </div>
      </div>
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
  .result-bubble-light { background: rgba(255, 255, 255, 0.5); border-radius: 24px; border: 1px solid white; }
  .result-bubble-dark { background: #1a1a1a; border-radius: 24px; }
  .ls-1 { letter-spacing: 1px; }
</style>