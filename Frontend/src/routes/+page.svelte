<script lang="ts">
  import { resolve } from '$app/paths';

  const benefits = [
    {
      icon: '⚙',
      title: 'Wide range',
      description: 'Trucks, machinery and equipment in various sectors.'
    },
    {
      icon: '♧',
      title: 'Personal service',
      description: 'Direct and honest contact with short lines.'
    },
    {
      icon: '◇',
      title: 'Transparent information',
      description: 'Clear details and honest advice.'
    },
    {
      icon: '▣',
      title: 'Help with transport',
      description: 'We can arrange transport throughout Europe.'
    }
  ];
</script>

<svelte:head>
  <title>Home | Vehicles &amp; Machinery</title>
  <meta
    name="description"
    content="Discover our range of used trucks, vehicles and machinery."
  />
</svelte:head>

<!-- Hero section -->
<section
  class="relative flex min-h-120 items-center overflow-hidden bg-[#243746] px-6 py-16 text-white sm:px-8 lg:px-[6vw] lg:py-16"
>
  <div
    class="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#243746] to-[#526777] text-center text-sm text-[#d4dce2]"
    aria-hidden="true"
  >
    Hero background image — trucks and excavator
  </div>

  <div class="relative z-10 max-w-155">
    <p class="mb-3 text-xs font-bold tracking-[0.12em] text-[#f5b928] sm:text-sm">
      TRUCKS, MACHINERY AND MORE
    </p>

    <h1 class="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
      Reliable machines
      <span class="block text-[#f5b928]">for every job</span>
    </h1>

    <p class="my-6 leading-7 text-[#f0f2f4]">
      Trucks, vans, earth-moving machinery, trailers and more.
      <br class="hidden sm:block" />
      Quality used vehicles and equipment, ready to work.
    </p>

    <div class="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
      <a
        href={resolve('/stock')}
        class="inline-flex min-h-13 items-center justify-center gap-3 rounded border border-[#f5b928] bg-[#f5b928] px-5 py-3 font-bold text-[#17222f] no-underline transition-colors hover:bg-[#e6a91b]"
      >
        <span aria-hidden="true">⌕</span>
        Browse our stock
        <span aria-hidden="true">→</span>
      </a>

      <a
        href={resolve('/sell')}
        class="inline-flex min-h-13 items-center justify-center gap-3 rounded border border-[#dce2e8] bg-transparent px-5 py-3 font-bold text-white no-underline transition-colors hover:bg-white/10"
      >
        Sell your machine
        <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</section>

<!-- About us -->
<section class="grid min-h-75 grid-cols-1 md:grid-cols-2">
  <div
    class="flex min-h-55 items-center justify-center bg-[#e3e5e7] p-6 text-center text-sm text-[#626970] md:min-h-75"
    aria-hidden="true"
  >
    Company / stock yard image
  </div>

  <div class="self-center px-6 py-10 sm:px-10 lg:px-[5vw] lg:py-12">
    <p class="mb-2 text-xs font-bold tracking-[0.12em] text-[#b78300] sm:text-sm">
      ABOUT US
    </p>

    <h2 class="mb-4 text-3xl font-bold leading-tight text-[#17222f] sm:text-4xl">
      More than just machines
    </h2>

    <p class="mb-6 leading-7 text-[#555d65]">
      We are a family business with experience in the purchase and sale
      of trucks, machinery and equipment. Our stock and personal approach
      help you find the right machine for your needs.
    </p>

    <a
      href={resolve('/stock')}
      class="inline-flex min-h-12 items-center justify-center gap-4 rounded bg-[#f5b928] px-5 py-3 font-bold text-[#17222f] no-underline transition-colors hover:bg-[#e6a91b]"
    >
      View our stock
      <span aria-hidden="true">→</span>
    </a>
  </div>
</section>

<!-- Why choose us -->
<section class="px-6 py-12 sm:px-8 sm:py-14 lg:px-[6vw]">
  <p class="mb-2 text-xs font-bold tracking-[0.12em] text-[#b78300] sm:text-sm">
    WHY CHOOSE US
  </p>

  <h2 class="text-3xl font-bold leading-tight text-[#17222f] sm:text-4xl">
    A reliable partner
  </h2>

  <div class="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-8">
    {#each benefits as benefit (benefit.title)}
      <article>
        <div
          class="flex size-14.5 items-center justify-center rounded-full bg-[#172b3c] text-2xl text-white"
          aria-hidden="true"
        >
          {benefit.icon}
        </div>

        <h3 class="mb-2 mt-4 text-lg font-bold text-[#17222f]">
          {benefit.title}
        </h3>

        <p class="leading-relaxed text-[#555d65]">
          {benefit.description}
        </p>
      </article>
    {/each}
  </div>
</section>

<!-- Contact banner -->
<section
  class="relative flex min-h-65 items-center overflow-hidden bg-[#17222f] px-6 py-12 text-white sm:px-8 lg:px-[6vw]"
>
  <div
    class="absolute inset-0 flex items-center justify-center bg-linear-to-r from-[#17222f] to-[#263747] text-center text-sm text-[#c7cdd3]"
    aria-hidden="true"
  >
    Machinery background image
  </div>

  <div class="relative z-10 max-w-150">
    <h2 class="text-3xl font-bold leading-tight sm:text-4xl">
      Looking for something specific?
    </h2>

    <p class="mt-4 leading-relaxed">
      We are happy to help you find the right machine or answer your questions.
    </p>

    <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
      <a
        href={resolve('/sell')}
        class="inline-flex min-h-12 items-center justify-center gap-3 rounded border border-[#f5b928] bg-[#f5b928] px-5 py-3 font-bold text-[#17222f] no-underline transition-colors hover:bg-[#e6a91b]"
      >
        Sell your machine
        <span aria-hidden="true">→</span>
      </a>

      <a
        href="tel:+32000000000"
        class="inline-flex min-h-12 items-center justify-center rounded border border-[#aeb5bd] px-5 py-3 font-bold text-white no-underline transition-colors hover:bg-white/10"
      >
        +32 000 00 00 00
      </a>
    </div>
  </div>
</section>
