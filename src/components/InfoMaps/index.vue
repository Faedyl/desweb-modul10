<template>
  <div class="bg-purple-50 p-36 rounded-2xl">
    <div>
      <span class="text-3xl">Lokasi Saat ini</span>
      <div class="relative w-full h-96">
        <iframe class="absolute top-0 left-0 w-full h-full rounded-3xl"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d120860.73732861526!2d-74.0059418!3d40.7127847!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zMDA2JzEwLjAiTiA3NMKwMjUnMzcuNyJX!5e0!3m2!1sen!2sus!4v1648482801994!5m2!1sen!2sus"
          frameborder="0" style="border:0;" allowfullscreen="" aria-hidden="false" tabindex="0">
        </iframe>
      </div>

    </div>


  </div>
</template>
<script>
export default {
  data() {
    return {
      name: 'InfoMaps',
    }
  }
};
</script>
