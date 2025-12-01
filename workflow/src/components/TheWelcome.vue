<script setup>
import { ref, computed, onMounted } from 'vue';

const copyright = "© 2024 My App. All rights reserved.";

const footerLinks = ref([
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Contact", href: "/contact" },
]);

const socialLinks = ref([
  { platform: "Twitter", href: "https://twitter.com/yourapp" },
  { platform: "GitHub", href: "https://github.com/yourapp" },
  { platform: "LinkedIn", href: "https://linkedin.com/company/yourapp" },
]);

const footerRef = ref(null);

// Set properties directly on the web component after mount
onMounted(() => {
  if (footerRef.value) {
    footerRef.value.links = footerLinks.value;
    footerRef.value.socialLinks = socialLinks.value;
  }
});
</script>

<template>
  <redrob-footer
    ref="footerRef"
    :copyright="copyright"
    show-user
  >
    <div slot="brand">
      <h3 style="color: white; margin-bottom: 0.5rem">My App</h3>
      <p style="font-size: 0.875rem">Building amazing things together</p>
    </div>
    <div slot="extra">
      <p style="font-size: 0.875rem">
        Need help? <a href="/support">Contact Support</a>
      </p>
    </div>
  </redrob-footer>
</template>
