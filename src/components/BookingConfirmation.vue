<template>
  <div class="card-beige p-4 mt-4 text-start">
    <h4>✅ Booking received!</h4>
    <p>Thank you {{ data.name }}, we will email you at {{ data.email }} shortly.</p>
    <hr />
    <div><strong>Destination:</strong> {{ data.trip }}</div>
    <div><strong>Date:</strong> {{ data.date }}</div>
    <div><strong>Travelers:</strong> {{ data.travelers }}</div>
    <div><strong>Phone:</strong> {{ data.phone }}</div>
    <div v-if="data.notes"><strong>Requests:</strong> {{ data.notes }}</div>
  </div>
</template>

<script>
export default {
  props: { data: { type: Object, required: true } },
}
</script>
