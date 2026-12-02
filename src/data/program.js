// Builds a complete day-by-day programme (times, transport, hotel) for a trip.
// Times are indicative: final flight times are confirmed at booking.

export function buildProgram(t) {
  const { flight, transfer, hotel, plan, airportBack } = t
  const days = []

  days.push({
    day: 1,
    title: `Departure & arrival in ${t.arrivalCity}`,
    items: [
      { time: flight.depart, type: 'flight', text: `Flight ${flight.from} → ${flight.to} (${flight.duration})` },
      { time: flight.arrive, type: 'flight', text: `Arrival at ${flight.to}${flight.note ? ' – ' + flight.note : ''}` },
      { time: addNote(flight.arrive, 1), type: 'transfer', text: transfer },
      { time: hotel.checkIn, type: 'hotel', text: `Check-in at ${hotel.name} (${hotel.area})` },
      { time: '19:30', type: 'food', text: t.welcomeDinner },
    ],
  })

  plan.forEach(([title, morning, afternoon, evening], i) => {
    days.push({
      day: i + 2,
      title,
      items: [
        { time: '08:00', type: 'food', text: `Breakfast at ${hotel.name}` },
        { time: '09:30', type: 'visit', text: morning },
        { time: '14:30', type: 'visit', text: afternoon },
        { time: '19:30', type: 'food', text: evening },
      ],
    })
  })

  days.push({
    day: plan.length + 2,
    title: 'Check-out & return to Tunis',
    items: [
      { time: '08:00', type: 'food', text: 'Breakfast and last-minute shopping' },
      { time: hotel.checkOut, type: 'hotel', text: `Check-out from ${hotel.name}` },
      { time: '13:00', type: 'transfer', text: airportBack },
      { time: '16:00', type: 'flight', text: `Return flight ${flight.to} → ${flight.from}` },
    ],
  })

  return days
}

// Arrival time + ~1 hour (used for the airport transfer line); falls back to the raw text.
function addNote(time, hours) {
  const m = /^(\d{1,2}):(\d{2})(.*)$/.exec(time)
  if (!m) return time
  const h = (Number(m[1]) + hours) % 24
  return `${String(h).padStart(2, '0')}:${m[2]}${m[3]}`
}
