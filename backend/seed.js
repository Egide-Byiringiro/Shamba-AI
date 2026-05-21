import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Shamba AI database...\n')

  // Clean all existing data
  await prisma.message.deleteMany()
  await prisma.diagnosis.deleteMany()
  await prisma.alert.deleteMany()
  await prisma.oTP.deleteMany()
  await prisma.marketPrice.deleteMany()
  await prisma.apiCache.deleteMany()
  await prisma.farmer.deleteMany()

  console.log('🗑️  Cleaned old data\n')

  // ── Create farmers ─────────────────────────────────────────────────
  const jean = await prisma.farmer.create({
    data: {
      phone: '+250780000001',
      name: 'Uwimana Jean',
      district: 'Gasabo',
      province: 'Kigali',
      lat: -1.8523,
      lon: 30.1219,
      crops: ['Ibirayi', 'Ibigori'],
      role: 'FARMER',
    }
  })

  const grace = await prisma.farmer.create({
    data: {
      phone: '+250780000002',
      name: 'Mukamana Grace',
      district: 'Musanze',
      province: 'Northern',
      lat: -1.4990,
      lon: 29.6340,
      crops: ['Ibirayi', 'Ingano'],
      role: 'FARMER',
    }
  })

  const eric = await prisma.farmer.create({
    data: {
      phone: '+250780000003',
      name: 'Habimana Eric',
      district: 'Nyagatare',
      province: 'Eastern',
      lat: -1.2956,
      lon: 30.3282,
      crops: ['Ibigori', 'Ibishyimbo'],
      role: 'FARMER',
    }
  })

  const alice = await prisma.farmer.create({
    data: {
      phone: '+250780000004',
      name: 'Dr Mutesi Alice',
      district: 'Nyarugenge',
      province: 'Kigali',
      lat: -1.9441,
      lon: 30.0619,
      crops: [],
      role: 'AGRONOMIST',
    }
  })

  const admin = await prisma.farmer.create({
    data: {
      phone: '+250780000005',
      name: 'Shamba Admin',
      district: 'Gasabo',
      province: 'Kigali',
      lat: -1.8523,
      lon: 30.1219,
      crops: [],
      role: 'ADMIN',
    }
  })

  console.log('👥 Farmers created:')
  console.log(`   👨‍🌾 ${jean.name} — ${jean.district} — crops: ${jean.crops.join(', ')}`)
  console.log(`   👩‍🌾 ${grace.name} — ${grace.district} — crops: ${grace.crops.join(', ')}`)
  console.log(`   👨‍🌾 ${eric.name} — ${eric.district} — crops: ${eric.crops.join(', ')}`)
  console.log(`   👩‍⚕️  ${alice.name} — ${alice.district} — Agronomist`)
  console.log(`   🔧 ${admin.name} — ${admin.district} — Admin\n`)

  // ── Seed a real diagnosis for Jean ────────────────────────────────
  const diagnosis = await prisma.diagnosis.create({
    data: {
      farmerId: jean.id,
      crop: 'Ibirayi',
      disease: 'Late Blight',
      diseaseEn: 'Late Blight (Phytophthora infestans)',
      confidence: 0.94,
      severity: 'HIGH',
      treatmentRw: [
        'Koresha umuti wa Mancozeb (2g ku liter)',
        'Kuraho igihingwa cyahumye hose',
        'Tegura undi murima kure y\'iyi ndwara'
      ],
      treatmentEn: [
        'Apply Mancozeb fungicide at 2g per liter of water',
        'Remove all infected plant material immediately',
        'Keep next field far from infected area'
      ],
      alertSent: true,
      alertedCount: 12,
      needsReview: false,
      reviewed: false,
      district: 'Gasabo',
      lat: -1.8523,
      lon: 30.1219,
    }
  })

  console.log(`🔬 Diagnosis seeded: ${diagnosis.disease} on ${diagnosis.crop} (${Math.round(diagnosis.confidence * 100)}% confidence)`)

  // ── Seed weather alert for Jean ───────────────────────────────────
  await prisma.alert.create({
    data: {
      farmerId: jean.id,
      type: 'WEATHER',
      titleRw: 'Imvura nyinshi iri guteganywa',
      messageRw: 'Ejo hashize saa tatu z\'umugoroba hazaza imvura nyinshi. Tegura imirima yawe kandi uhite utera ibirayi.',
      titleEn: 'Heavy rainfall expected',
      messageEn: 'Heavy rain expected this afternoon at 3pm. Prepare your farm and plant potatoes now.',
      severity: 'HIGH',
      district: 'Gasabo',
      lat: -1.8523,
      lon: 30.1219,
    }
  })

  // ── Seed disease alert for Grace ──────────────────────────────────
  await prisma.alert.create({
    data: {
      farmerId: grace.id,
      type: 'DISEASE',
      titleRw: 'Umurinzi w\'ibirayi yabonwe hafi yawe',
      messageRw: 'Umuhinzi wo hafi yawe yabonye indwara ya Late Blight ku ibirayi. Suzuma imirima yawe ubu.',
      titleEn: 'Late Blight detected nearby',
      messageEn: 'A nearby farmer detected Late Blight on potato crops. Check your fields now.',
      severity: 'HIGH',
      district: 'Musanze',
      lat: -1.4990,
      lon: 29.6340,
    }
  })

  console.log('🔔 Alerts seeded: weather alert + disease community alert\n')

  // ── Seed market prices ────────────────────────────────────────────
  const prices = [
    { crop:'Ibirayi', cropRw:'Ibirayi', pricePerKg:620, market:'Kimironko', district:'Gasabo', trend:'rising' },
    { crop:'Maize', cropRw:'Ibigori', pricePerKg:380, market:'Nyabugogo', district:'Nyarugenge', trend:'stable' },
    { crop:'Beans', cropRw:'Ibishyimbo', pricePerKg:850, market:'Kimironko', district:'Gasabo', trend:'rising' },
    { crop:'Sweet Potato', cropRw:'Ikijumba', pricePerKg:290, market:'Musanze Market', district:'Musanze', trend:'falling' },
    { crop:'Tomato', cropRw:'Inyanya', pricePerKg:450, market:'Nyabugogo', district:'Nyarugenge', trend:'stable' },
    { crop:'Banana', cropRw:'Inzabibu', pricePerKg:200, market:'Rubavu Market', district:'Rubavu', trend:'stable' },
    { crop:'Wheat', cropRw:'Ingano', pricePerKg:520, market:'Huye Market', district:'Huye', trend:'rising' },
    { crop:'Sorghum', cropRw:'Urugwiro', pricePerKg:310, market:'Nyagatare Market', district:'Nyagatare', trend:'stable' },
  ]

  await prisma.marketPrice.createMany({ data: prices })
  console.log(`💰 Market prices seeded: ${prices.length} crops\n`)

  // ── Final summary ─────────────────────────────────────────────────
  const summary = {
    farmers: await prisma.farmer.count(),
    alerts: await prisma.alert.count(),
    diagnoses: await prisma.diagnosis.count(),
    marketPrices: await prisma.marketPrice.count(),
  }

  console.log('🎉 Database fully seeded!')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`   Users:         ${summary.farmers}`)
  console.log(`   Alerts:        ${summary.alerts}`)
  console.log(`   Diagnoses:     ${summary.diagnoses}`)
  console.log(`   Market prices: ${summary.marketPrices}`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('\n✅ Run: npx prisma studio')
}

main()
  .catch(e => {
    console.error('❌ Seed failed:', e.message)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())