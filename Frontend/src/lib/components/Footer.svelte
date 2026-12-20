<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<footer class="grid grid-cols-1 gap-8 bg-[#151d26] px-4 py-8 text-[#f5f5f5] sm:px-[5%] sm:py-12 md:grid-cols-2 md:gap-8">
  <!-- Company information -->
  <div class="px-0 md:px-4">
    <a
        href={resolve('/')}
      class="mb-4 inline-block text-2xl font-bold text-[#f5b928] no-underline"
    >
      BEL EQUIPMENT
    </a>

    <p class="max-w-[400px] leading-[1.7] text-[#c5cbd2]">
      Purchase and sale of used cars, trucks, machinery and equipment.
    </p>
  </div>

  <!-- Contact information -->
  <div class="border-t border-[#39414a] pt-6 md:border-l md:border-t-0 md:py-0 md:pl-8">
    <h3 class="mb-6 text-lg font-semibold">Contact</h3>

    <address class="not-italic">
      <p class="mb-4 grid grid-cols-[70px_1fr] gap-3 leading-relaxed sm:grid-cols-[80px_1fr]">
        <strong class="text-[#f5b928]">Address</strong>
        <span>Rue de l'Informatique 18, Grâce-Hollogne 4460, Belgium</span>
      </p>

      <p class="mb-4 grid grid-cols-[70px_1fr] gap-3 leading-relaxed sm:grid-cols-[80px_1fr]">
        <strong class="text-[#f5b928]">Phone</strong>
        <span class="flex flex-col items-start">
          <a
            href="tel:+32123456789"
            class="text-inherit no-underline hover:underline"
          >
            +32 12 34 56 78
          </a>

          <a
            href="tel:+32987654321"
            class="text-inherit no-underline hover:underline"
          >
            +32 98 76 54 32
          </a>
        </span>
      </p>

      <p class="mb-4 grid grid-cols-[70px_1fr] gap-3 leading-relaxed sm:grid-cols-[80px_1fr]">
        <strong class="text-[#f5b928]">Email</strong>
        <a
          href="mailto:info@belequipment.be"
          class="text-inherit no-underline hover:underline"
        >
          info@belequipment.be
        </a>
      </p>
    </address>
  </div>

  <!-- Copyright -->
  <div class="col-span-1 mt-2 border-t border-[#39414a] pt-6 text-center text-sm text-[#aeb5bd] md:col-span-2">
    &copy; {new Date().getFullYear()} BEL EQUIPMENT. All rights reserved.
  </div>
</footer>