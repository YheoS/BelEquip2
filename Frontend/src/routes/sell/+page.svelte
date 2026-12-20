
<script lang="ts">
  let name = $state('');
  let phone = $state('');
  let email = $state('');
  let address = $state('');
  let description = $state('');
  let pictures = $state<File[]>([]);
  let error = $state('');
  let success = $state(false);

  function handleFiles(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const selectedFiles = Array.from(input.files ?? []);

    pictures = [...pictures, ...selectedFiles];
    input.value = '';
  }

  function removePicture(index: number) {
    pictures = pictures.filter((_, i) => i !== index);
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    error = '';
    success = false;

    if (!phone.trim() && !email.trim()) {
      error = 'Please provide at least a phone number or an email address.';
      return;
    }

    console.log('Machine submission:', {
      name,
      phone,
      email,
      address,
      description,
      pictures
    });

    success = true;
  }
</script>

<svelte:head>
  <title>Sell Your Machine</title>
  <meta
    name="description"
    content="Submit your vehicle or machinery for consideration."
  />
</svelte:head>

<div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
  <header class="mb-12 max-w-2xl">
    <p class="mb-2 text-sm font-bold tracking-widest text-amber-700">
      SELL YOUR MACHINE
    </p>

    <h1 class="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
      Looking to sell?
    </h1>

    <p class="leading-relaxed text-slate-600">
      Tell us about your machine and provide your contact details.
      <br />
      We'll have the information we need to get in touch.
    </p>
  </header>

  <form onsubmit={handleSubmit} class="space-y-10">
    <!-- Contact details -->
    <section class="border-b border-slate-200 pb-8">
      <h2 class="mb-2 text-xl font-bold text-slate-900">
        Your contact details
      </h2>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Name
          <input
            type="text"
            bind:value={name}
            placeholder="Your name"
            autocomplete="name"
            class="w-full rounded border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          />
        </label>

        <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Phone number
          <input
            type="tel"
            bind:value={phone}
            placeholder="Your phone number"
            autocomplete="tel"
            class="w-full rounded border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          />
        </label>

        <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Email address
          <input
            type="email"
            bind:value={email}
            placeholder="you@example.com"
            autocomplete="email"
            class="w-full rounded border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          />
        </label>

        <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Address
          <input
            type="text"
            bind:value={address}
            placeholder="Your address"
            autocomplete="street-address"
            class="w-full rounded border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          />
        </label>
      </div>
    </section>

    <!-- Machine description -->
    <section class="border-b border-slate-200 pb-8">
      <h2 class="mb-2 text-xl font-bold text-slate-900">
        About your machine
      </h2>

      <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
        <textarea
          bind:value={description}
          rows="7"
          placeholder="Tell us about the machine, its condition, age, hours, price, or anything else..."
          class="w-full resize-y rounded border border-slate-300 bg-white px-4 py-3 font-normal leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
        ></textarea>
      </label>
    </section>

    <!-- Pictures -->
    <section class="border-b border-slate-200 pb-8">
      <h2 class="mb-2 text-xl font-bold text-slate-900">Pictures</h2>

      <p class="mb-6 text-sm leading-relaxed text-slate-600">
        Upload pictures of your machine. You can select multiple images.
      </p>

      <label
        class="flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-amber-500 hover:bg-amber-50"
      >
        <span class="text-4xl font-light text-amber-600" aria-hidden="true">+</span>
        <span class="font-semibold text-slate-800">Add pictures</span>
        <span class="text-sm text-slate-500">
          Click to select image files
        </span>

        <input
          type="file"
          accept="image/*"
          multiple
          onchange={handleFiles}
          class="max-w-full text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded file:border-0 file:bg-slate-200 file:px-3 file:py-2 file:font-semibold file:text-slate-800 hover:file:bg-slate-300"
        />
      </label>

      {#if pictures.length > 0}
        <ul class="mt-4 space-y-2">
        {#each pictures as picture, i (`${picture.name}-${i}`)}
            <li
              class="flex items-center justify-between gap-4 rounded border border-slate-200 bg-white p-3"
            >
              <span class="min-w-0 break-all text-sm text-slate-700">
                {picture.name}
              </span>

              <button
                type="button"
                class="shrink-0 text-sm font-semibold text-red-700 hover:text-red-900 hover:underline"
                onclick={() => removePicture(i)}
                aria-label={`Remove ${picture.name}`}
              >
                Remove
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </section>

    <!-- Feedback -->
    {#if error}
      <p
        class="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        role="alert"
      >
        {error}
      </p>
    {/if}

    {#if success}
      <p
        class="rounded border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        role="status"
      >
        Form data logged to the console successfully.
      </p>
    {/if}

    <div>
      <button
        type="submit"
        class="inline-flex min-h-12 items-center justify-center gap-3 rounded bg-amber-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
      >
        Submit your machine
        <span aria-hidden="true">→</span>
      </button>
    </div>
  </form>
</div>
