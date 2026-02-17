<!-- src/routes/blog/+page.svelte -->

<script>
  import { base } from '$app/paths';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'Why Visualize RSA? Understanding the Core Math Behind Public-Key Crypto', 
      description: 'An introduction to RSA as an educational tool, explaining why visualizing key generation, modular exponentiation, and the public-private key relationship makes asymmetric cryptography easier to grasp.' 
    },
    { 
      href: '/blog/posts/post2', 
      title: 'Step-by-Step: How RSA Key Pairs Are Generated', 
      description: 'A detailed walkthrough of selecting small primes p and q, computing n and Euler’s totient φ(n), choosing a coprime public exponent e, and finding the private exponent d via modular inverse — exactly as shown in the visualizer.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'The Role of Prime Numbers and Totient Function in RSA Security', 
      description: 'Explore why RSA relies on large primes, how φ(n) = (p-1)(q-1) works, and why small values in the tool reveal the math without hiding complexity.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'Encryption Demystified: Modular Exponentiation in Action', 
      description: 'See how a plaintext message m is transformed into ciphertext c = m^e mod n using the public key, with visual breakdowns of efficient exponentiation and why the modulus n keeps values manageable.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Decryption Magic: Recovering the Original Message', 
      description: 'Understand the inverse operation c^d mod n = m, why d is the modular inverse of e, and how the visualizer proves RSA’s correctness through small-number examples.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'Common Pitfalls: Input Validation and Edge Cases in RSA', 
      description: 'Learn about real-world constraints visualized in the tool — non-prime inputs, identical primes, messages outside 0 < m < n — and why these checks highlight fundamental RSA properties.' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'RSA in Education: From Small Numbers to Real-World Implications', 
      description: 'How practicing with tiny primes builds intuition for modular arithmetic, the one-way nature of factoring, and why RSA remains a cornerstone concept despite modern key sizes.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | RSA Key Visualizer Insights</title>
  <meta name="description" content="Educational articles and guides on understanding RSA cryptography through interactive visualizations of key generation, encryption, and decryption." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-journal-richtext"></i> Blog: RSA Key Visualizer Insights</h1>
    <p class="subtitle">
      In-depth explanations, step-by-step math breakdowns, and teaching tips for mastering RSA internals.
      Explore how small-number examples reveal the beauty and power of public-key cryptography.
      All visualizations run entirely in your browser — no data leaves your device.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 3rem;
    padding-bottom: 5rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 2.5rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    background: linear-gradient(135deg, var(--brand-curry), #d4c402);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    font-size: 1.15rem;
    color: var(--color-text-muted);
    max-width: 720px;
    margin: 0 auto;
    line-height: 1.75;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.75rem;
  }

  .post-card {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    border-radius: 20px;
    overflow: hidden;
    transition: all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-shadow);
  }

  .post-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }

  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.75rem;
  }

  .post-title {
    font-size: 1.35rem;
    font-weight: 600;
    margin-bottom: 0.9rem;
    color: var(--brand-curry);
    line-height: 1.35;
  }

  .post-description {
    color: var(--color-text-muted);
    flex-grow: 1;
    margin-bottom: 1.25rem;
    font-size: 1.05rem;
    line-height: 1.6;
  }

  .read-more {
    color: var(--brand-curry);
    font-weight: 600;
    font-size: 1rem;
    align-self: flex-start;
    transition: all 0.3s ease;
  }

  .post-card:hover .read-more {
    color: var(--brand-curry-hover);
    transform: translateX(8px);
  }

  /* Responsive tweaks */
  @media (max-width: 768px) {
    .blog-header h1 {
      font-size: 2.3rem;
    }
    .posts-grid {
      gap: 1.25rem;
    }
    .post-card .card-body {
      padding: 1.5rem;
    }
  }
</style>