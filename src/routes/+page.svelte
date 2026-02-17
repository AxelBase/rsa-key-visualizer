<script>
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
  <title>RSA Key Visualizer - Interactive Educational Tool for RSA Cryptography</title>
  <meta name="description" content="Explore RSA internals with small primes: visualize key generation, modular exponentiation, encryption and decryption step-by-step. Free, client-side, educational web utility for students and cryptography enthusiasts." />
  <meta name="keywords" content="RSA visualizer, RSA education, key generation visualization, modular exponentiation, cryptography tutorial, learn RSA, public key cryptography" />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="RSA Key Visualizer - See the Math Behind RSA" />
  <meta property="og:description" content="Interactive browser-based tool to understand RSA cryptography through clear visualizations of key generation, encryption and decryption using small numbers." />
  <meta property="og:url" content="{base}/" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="RSA Key Visualizer - Interactive Educational Tool" />
  <meta name="twitter:description" content="Demystify RSA math with step-by-step visuals. Perfect for learning public-key cryptography." />
</svelte:head>

<div class="container py-5">
  <section id="home" class="text-center mb-5" in:fade={{ duration: 1000 }}>
    <h1 class="display-3 fw-bold text-gradient mb-3">AxelBase Visualizer</h1>
    <p class="lead text-muted mx-auto" style="max-width: 700px;">
      A professional, interactive tool for understanding the math behind RSA Cryptography.
    </p>
    <div class="d-flex justify-content-center gap-3 mt-4">
      <a href="{base}/key-gen" class="btn btn-primary btn-lg px-4">Get Started</a>
      <a href="#about" class="btn btn-outline-secondary rounded-pill px-4">Learn More</a>
    </div>
  </section>

  <div class="row g-4 justify-content-center mb-5">
    <div class="col-md-5" in:fly={{ y: 50, duration: 800, delay: 200 }}>
      <div class="glass glass-card p-4 h-100 text-center">
        <div class="fs-1 mb-3">🔑</div>
        <h3 class="fw-bold">Key Generation</h3>
        <p class="text-muted small">Select prime numbers and watch the Euler totient function create your keys.</p>
        <a href="{base}/key-gen" class="btn btn-primary w-100 mt-auto">Open Generator</a>
      </div>
    </div>
    <div class="col-md-5" in:fly={{ y: 50, duration: 800, delay: 400 }}>
      <div class="glass glass-card p-4 h-100 text-center">
        <div class="fs-1 mb-3">🔒</div>
        <h3 class="fw-bold">Encrypt & Decrypt</h3>
        <p class="text-muted small">Input messages and ciphertexts to see modular exponentiation in action.</p>
        <a href="{base}/encrypt" class="btn btn-primary w-100 mt-auto">Try Encryption</a>
      </div>
    </div>
  </div>

<section id="about" class="py-5 scroll-mt">
  <div class="glass-card glass p-5">
    <h2 class="fw-bold text-gradient mb-4">About the Project</h2>
    
    <p>The <strong>RSA Key Visualizer</strong> is a free, open-source, fully client-side web application created to make the mathematics of RSA cryptography accessible and understandable. RSA (Rivest–Shamir–Adleman) is one of the foundational public-key cryptosystems, yet its inner workings—prime factorization, Euler's totient function, modular inverses, and exponentiation—are frequently presented as abstract or intimidating concepts hidden behind large numbers and complex notation.</p>

    <p>This tool changes that by deliberately restricting inputs to <strong>small prime numbers</strong> (typically below 100), allowing every single mathematical step to be visible, verifiable, and human-readable. Instead of relying on black-box libraries or trusting pre-computed results, users can watch how two small primes p and q become the modulus n, how φ(n) is calculated, why the public exponent e must be coprime to φ(n), and how the private exponent d is derived as the modular inverse. The same transparency applies to encryption (m^e mod n) and decryption (c^d mod n), revealing why the process is reversible only with knowledge of d.</p>

    <p>Designed primarily for <strong>students</strong>, <strong>educators</strong>, and <strong>self-learners</strong> in computer science, mathematics, and cybersecurity, the visualizer removes the fear of big numbers so that the focus remains on understanding core principles: one-way functions, computational hardness, the role of primality, and the elegance of modular arithmetic. All computations happen in your browser using JavaScript's native BigInt—no data is ever sent to a server, no tracking occurs, and no installation is required.</p>

    <p>The project aligns with the philosophy that <strong>deep understanding comes from seeing, not just reading</strong>. By providing immediate feedback on invalid inputs (non-primes, identical primes, messages outside 0 less than m less than n), it also teaches essential constraints that underpin real-world RSA implementations. While the tool uses tiny values unsuitable for actual security, the mathematics is identical to production-grade RSA—only the scale differs. This makes it an ideal stepping stone before exploring secure libraries, key sizes of 2048+ bits, padding schemes (OAEP, PKCS#1), and hybrid encryption systems.</p>

    <p>Whether you're preparing for a cryptography exam, teaching a discrete mathematics class, or simply curious about how HTTPS public keys work under the hood, this visualizer offers a clear, interactive window into one of the most influential algorithms in modern computing. It is and always will be <strong>free</strong>, <strong>ad-free</strong>, and <strong>privacy-respecting</strong>.</p>

    <p class="mt-4"><em>Explore RSA mathematics with confidence—every step is visible, every calculation is yours to verify.</em></p>
  </div>
</section>

<section id="how-to" class="py-5 scroll-mt">
  <div class="text-center mb-5">
    <h2 class="fw-bold">How to Use</h2>
    <p class="lead text-muted">Three simple pages, one logic file, instant feedback. Follow these steps to get the most out of the RSA Key Visualizer.</p>
  </div>

  <div class="row g-4 justify-content-center">
    <div class="col-lg-10">
      <div class="accordion glass rounded-4 overflow-hidden" id="howToAcc">
        
        <div class="accordion-item bg-transparent border-0 border-bottom">
          <h2 class="accordion-header">
            <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#step1">
              Step 1: Generate an RSA Key Pair
            </button>
          </h2>
          <div id="step1" class="accordion-collapse collapse show" data-bs-parent="#howToAcc">
            <div class="accordion-body">
              <p>Navigate to the <strong>Key Generation</strong> page via the navbar or home page link.</p>
              <p>Enter two small, distinct prime numbers in the fields labeled <strong>p</strong> and <strong>q</strong>. Good starting examples are 61 and 53, or 17 and 11. The tool automatically validates that both values are prime and different.</p>
              <p>Click <strong>Generate Keys</strong>. You will instantly see:</p>
              <ul>
                <li>n = p × q</li>
                <li>φ(n) = (p-1) × (q-1)</li>
                <li>e — usually 65537 (or a small coprime fallback)</li>
                <li>d — the modular inverse of e modulo φ(n)</li>
              </ul>
              <p>Copy the public key (n, e) and private key (n, d) values — you will need them for encryption and decryption. All steps are displayed clearly so you can follow the math.</p>
            </div>
          </div>
        </div>

        <div class="accordion-item bg-transparent border-0 border-bottom">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#step2">
              Step 2: Encrypt a Message
            </button>
          </h2>
          <div id="step2" class="accordion-collapse collapse" data-bs-parent="#howToAcc">
            <div class="accordion-body">
              <p>Go to the <strong>Encrypt/Decrypt</strong> page.</p>
              <p>In the left column (Encryption):</p>
              <ul>
                <li>Enter a small integer message m where <strong>0 less than m less than n</strong> (e.g., 1234 or 65)</li>
                <li>Paste the n and e values from your key pair</li>
                <li>Click <strong>Encrypt</strong></li>
              </ul>
              <p>The tool computes c = m^e mod n and shows the step clearly. If m is out of range or fields are empty, you will see a helpful error message. Copy the resulting ciphertext c for decryption practice.</p>
            </div>
          </div>
        </div>

        <div class="accordion-item bg-transparent border-0">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#step3">
              Step 3: Decrypt the Ciphertext
            </button>
          </h2>
          <div id="step3" class="accordion-collapse collapse" data-bs-parent="#howToAcc">
            <div class="accordion-body">
              <p>Still on the <strong>Encrypt/Decrypt</strong> page, in the right column (Decryption):</p>
              <ul>
                <li>Paste the ciphertext c from the encryption step</li>
                <li>Paste the same n and the private exponent d</li>
                <li>Click <strong>Decrypt</strong></li>
              </ul>
              <p>The tool computes m = c^d mod n and displays the recovered message. When using correct keys, you should see the exact original plaintext returned. Try incorrect d values to see how decryption fails—producing meaningless output—which illustrates why the private key must remain secret.</p>
              <p class="mt-3"><strong>Tips for best experience:</strong></p>
              <ul>
                <li>Use the same browser tab/session to keep values handy</li>
                <li>Experiment with different small primes to see how results change</li>
                <li>Always remember: this is <strong>educational only</strong> — never use these small keys for real data</li>
              </ul>
              <p>That’s it! Three pages, one core logic file, and instant visual feedback on every RSA fundamental.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>

<section id="faq" class="py-5 mb-5 scroll-mt">
  <h2 class="fw-bold mb-4 text-center">Frequently Asked Questions</h2>
  
  <div class="accordion glass rounded-4 overflow-hidden" id="faqAcc">
    
    <div class="accordion-item bg-transparent border-0 border-bottom">
      <h2 class="accordion-header">
        <button class="accordion-button fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
          Is this tool secure for real encryption?
        </button>
      </h2>
      <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAcc">
        <div class="accordion-body text-muted">
          <strong>No — this is strictly an educational demonstration.</strong> The RSA Key Visualizer uses very small prime numbers so that every mathematical step is visible and understandable. Real-world RSA requires primes of at least 2048 bits (often 3072 or 4096), cryptographically secure random generation, proper padding schemes (OAEP or PKCS#1 v2.1), and protection against side-channel attacks. Small keys are trivial to factor and offer zero practical security. Never use values generated here to protect actual data.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 border-bottom">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
          Why are the primes limited to small values?
        </button>
      </h2>
      <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
        <div class="accordion-body text-muted">
          Small primes (under 100) keep calculations fast, human-readable, and verifiable by hand if desired. With large numbers the intermediate steps become too big to display meaningfully, defeating the educational purpose. The mathematics is identical at any scale — only the computational difficulty of factoring changes. Once you understand the process here, the same principles apply to production key sizes.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 border-bottom">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
          Does the tool collect or store any data I enter?
        </button>
      </h2>
      <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
        <div class="accordion-body text-muted">
          <strong>No data is collected, stored, or transmitted.</strong> Everything runs entirely in your browser using JavaScript. Your primes, messages, keys, and ciphertexts never leave your device. There are no servers, no analytics, no cookies for tracking, and no localStorage persistence beyond the current tab session. Review the full <a href="{base}/privacy" class="text-decoration-underline">Privacy Policy</a> for details.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 border-bottom">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
          Can I use large primes or real messages?
        </button>
      </h2>
      <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
        <div class="accordion-body text-muted">
          The tool accepts larger numbers (JavaScript BigInt has no hard limit), but performance slows significantly above ~100-bit primes due to exponentiation cost. More importantly, the interface is optimized for small values so steps remain readable. For real messages or secure usage, use established cryptographic libraries (OpenSSL, libsodium, cryptography.io in Python, Web Crypto API) — never this educational demo.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 border-bottom">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
          Why does decryption sometimes give wrong results?
        </button>
      </h2>
      <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
        <div class="accordion-body text-muted">
          Most commonly this happens when using an incorrect private exponent d, wrong n, or mismatched key pair. Double-check that you copied all three values (n, e/d) exactly from the key generation step. Also ensure the ciphertext came from encrypting with the matching public key. The tool is deterministic — correct inputs always recover the exact original message.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
          Can I run this tool offline or locally?
        </button>
      </h2>
      <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
        <div class="accordion-body text-muted">
          Yes! Because it is a static site built with SvelteKit and adapter-static, you can:
          <ul class="mb-0">
            <li>Clone the GitHub repository</li>
            <li>Run <code>npm install</code> and <code>npm run build</code></li>
            <li>Serve the <code>build/</code> folder with any static server (or open index.html directly in a browser)</li>
          </ul>
          <p class="mt-3">No internet connection is required after the initial load — perfect for classrooms or offline study.</p>
        </div>
      </div>
    </div>

  </div>
</section>

</div>

<style>
  .scroll-mt { scroll-margin-top: 120px; }
  
  :global(.accordion-button:not(.collapsed)) {
    background-color: rgba(157, 145, 1, 0.1) !important;
    color: var(--brand-curry) !important;
  }
</style>