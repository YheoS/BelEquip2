<script lang="ts">
  import { page } from '$app/state';
  import { resolve } from '$app/paths';

  let mobileMenuOpen = $state(false);
  let language = $state('EN');

  const navigation = [
    { label: 'Home', href: resolve('/') },
    { label: 'Our Stock', href: resolve('/stock') },
    { label: 'Sell Your Machine', href: resolve('/sell') }
  ];
</script>

<header class="relative z-10 flex min-h-21 items-center justify-between gap-8 bg-[#17222f] px-5 py-4 text-white sm:px-8 lg:px-[6vw]">
  <!-- Logo -->
  <a
    href={resolve('/')}
    aria-label="Company Name home"
    class="flex shrink-0 items-center gap-3 text-white no-underline"
  >
    <span class="-skew-x-12 pr-2 text-[1.65rem] font-black tracking-[-0.5rem] text-[#f5b928] sm:text-3xl">
      ///
    </span>

    <span class="flex flex-col leading-tight">
      <strong class="text-[0.95rem] tracking-wide sm:text-lg">
        BEL EQUIPMENT LOGO
      </strong>
      <small class="mt-1 text-[0.5rem] tracking-[0.07em] sm:text-[0.58rem]">
        TRUCKS &amp; MACHINERY
      </small>
    </span>
  </a>

  <!-- Mobile menu button -->
  <button
    type="button"
    class="ml-auto cursor-pointer border-0 bg-transparent text-2xl text-white lg:hidden"
    aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
    aria-expanded={mobileMenuOpen}
    onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
  >
    {mobileMenuOpen ? '✕' : '☰'}
  </button>

  <!-- Navigation -->
  <nav
    aria-label="Main navigation"
    class="{mobileMenuOpen ? 'flex' : 'hidden'} order-3 w-full flex-col lg:order-0 lg:flex lg:w-auto lg:flex-row lg:items-stretch lg:gap-10"
  >
    {#each navigation as item (item.href)}
        {@const isActive =
            page.url.pathname === item.href ||
            (item.href !== '/' && page.url.pathname.startsWith(item.href + '/'))}

        <a
            href={item.href}
            class="relative flex items-center border-t border-[#35414e] py-3 text-sm whitespace-nowrap transition-colors hover:text-[#f5b928] lg:border-t-0 lg:py-0"
            class:text-[#f5b928]={isActive}
            class:text-gray-100={!isActive}
            onclick={() => (mobileMenuOpen = false)}
        >
            {item.label}

            {#if isActive}
            <span class="absolute bottom-0 left-0 hidden h-0.75 w-full bg-[#f5b928] lg:block"></span>
            {/if}
        </a>
    {/each}
  </nav>

  <!-- Header actions -->
  <div class="flex shrink-0 items-center gap-2 sm:gap-4">
    <label class="flex cursor-pointer items-center gap-1.5">
      <span aria-hidden="true">🇬🇧</span>

      <select
        bind:value={language}
        aria-label="Language"
        class="w-10 cursor-pointer border-0 bg-transparent text-sm text-white outline-none"
      >
        <option value="EN" class="bg-white text-[#17222f]">EN</option>
        <option value="NL" class="bg-white text-[#17222f]">NL</option>
      </select>
    </label>
  </div>
</header>
