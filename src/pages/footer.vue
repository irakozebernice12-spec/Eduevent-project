<template>
  <footer class="bg-gray-900 text-gray-300 pt-12 pb-6">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        
        <div>
          <h3 class="text-white text-lg font-bold mb-4">About Us</h3>
          <p class="text-sm text-gray-400 leading-relaxed">
            Welcome to our School Events website. We are dedicated to providing the best digital solutions and services to our users.
          </p>
        </div>

        <div>
          <h3 class="text-white text-lg font-bold mb-4">Quick Links</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Services</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white text-lg font-bold mb-4">Follow Us</h3>
          <div class="flex space-x-4">
            <a href="#" class="hover:text-white transition-colors">Twitter</a>
            <a href="#" class="hover:text-white transition-colors">Instagram</a>
            <a href="#" class="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>

      </div>

      <hr class="border-gray-800 my-6" />

      <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>&copy; {{ currentYear }} Our Website. All rights reserved.</p>
        <p>Shaping the future of technology.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return {
      // Automatically updates the year
      currentYear: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
/* You can add custom styles here if you are not using Tailwind */
</style>