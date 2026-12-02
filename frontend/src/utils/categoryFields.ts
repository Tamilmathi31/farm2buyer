export interface CustomFieldDefinition {
  name: string;
  label: string;
  labelTa?: string;
  type: 'text' | 'number' | 'select' | 'date';
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface CategoryFieldConfig {
  isLivestock?: boolean;
  hasBreed?: boolean;
  hasAge?: boolean;
  hasWeight?: boolean;
  hasMilkYield?: boolean; // ONLY for Cow & Buffalo!
  hasGender?: boolean;
  hasVaccinationStatus?: boolean;
  hasHealthStatus?: boolean;
  customFields?: CustomFieldDefinition[];
}

export function getCategoryFieldConfig(categorySlug: string = ''): CategoryFieldConfig {
  const slug = (categorySlug || '').toLowerCase();

  // 1. COW & BUFFALO -> Milk Production allowed!
  if (slug === 'cow' || slug === 'buffalo') {
    return {
      isLivestock: true,
      hasBreed: true,
      hasAge: true,
      hasWeight: true,
      hasMilkYield: true, // Only Cow & Buffalo!
      hasGender: true,
      hasVaccinationStatus: true,
      hasHealthStatus: true
    };
  }

  // 2. BULL
  if (slug === 'bull') {
    return {
      isLivestock: true,
      hasBreed: true,
      hasAge: true,
      hasWeight: true,
      hasMilkYield: false, // NO Milk Yield for Bull!
      hasGender: true,
      hasVaccinationStatus: true,
      hasHealthStatus: true
    };
  }

  // 3. GOAT & SHEEP
  if (slug === 'goat' || slug === 'sheep') {
    return {
      isLivestock: true,
      hasBreed: true,
      hasAge: true,
      hasWeight: true,
      hasMilkYield: false, // NO Milk Yield for Goat/Sheep!
      hasGender: true,
      hasVaccinationStatus: true,
      hasHealthStatus: true
    };
  }

  // 4. HORSE
  if (slug === 'horse') {
    return {
      isLivestock: true,
      hasBreed: true,
      hasAge: true,
      hasWeight: true,
      hasMilkYield: false, // NO Milk Yield for Horse!
      hasGender: true,
      hasVaccinationStatus: true,
      hasHealthStatus: true
    };
  }

  // 5. PIG
  if (slug === 'pig') {
    return {
      isLivestock: true,
      hasBreed: true,
      hasAge: true,
      hasWeight: true,
      hasMilkYield: false, // NO Milk Yield for Pig!
      hasGender: true,
      hasVaccinationStatus: true,
      hasHealthStatus: true
    };
  }

  // 6. HEN & CHICKEN / DUCK / COUNTRY DOGS
  if (slug.includes('hen') || slug.includes('chicken') || slug.includes('duck') || slug.includes('dog')) {
    return {
      isLivestock: true,
      hasBreed: true,
      hasAge: true,
      hasWeight: true,
      hasMilkYield: false, // NO Milk Yield for Poultry or Dogs!
      hasGender: true,
      hasVaccinationStatus: true,
      hasHealthStatus: true
    };
  }

  // FARM & AGRICULTURE CATEGORIES:

  // 7. CROPS & PRODUCE
  if (slug.includes('crop') || slug.includes('produce')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'cropType', label: 'Crop Type', labelTa: 'பயிர் வகை', type: 'text', required: true, placeholder: 'e.g. Paddy / Turmeric / Sugarcane / Tomato' },
        { name: 'variety', label: 'Variety / Breed', labelTa: 'ரகம்', type: 'text', placeholder: 'e.g. Ponni / Bhavani / Hybrid' },
        { name: 'quantity', label: 'Quantity', labelTa: 'அளவு', type: 'number', required: true, placeholder: '100' },
        { name: 'unit', label: 'Unit', labelTa: 'அலகு', type: 'select', options: ['Kg', 'Ton', 'Bag', 'Quintal'], required: true },
        { name: 'harvestDate', label: 'Harvest Date', labelTa: 'அறுவடை தேதி', type: 'date' },
        { name: 'quality', label: 'Quality Grade', labelTa: 'தர சான்று', type: 'select', options: ['Grade A Premium', 'Grade B Standard', 'Organic Verified'] },
        { name: 'isOrganic', label: 'Farming Method', labelTa: 'விவசாய முறை', type: 'select', options: ['Organic (இயற்கை)', 'Non-Organic (செயற்கை)'] }
      ]
    };
  }

  // 8. SEEDS
  if (slug.includes('seed')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'seedType', label: 'Seed Type', labelTa: 'விதை வகை', type: 'text', required: true, placeholder: 'e.g. Paddy Seed / Cotton Seed' },
        { name: 'variety', label: 'Variety', labelTa: 'ரகம்', type: 'text', placeholder: 'e.g. CR 1009 / BPT 5204' },
        { name: 'quantity', label: 'Quantity', labelTa: 'அளவு', type: 'number', required: true },
        { name: 'unit', label: 'Unit', labelTa: 'அலகு', type: 'select', options: ['Kg', 'Packet', 'Bag', 'Grams'], required: true },
        { name: 'packagingDate', label: 'Packaging Date', labelTa: 'பேக்கிங் தேதி', type: 'date' },
        { name: 'expiryDate', label: 'Expiry Date', labelTa: 'காலாவதி தேதி', type: 'date' }
      ]
    };
  }

  // 9. GREEN FODDER
  if (slug.includes('green-fodder')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'fodderType', label: 'Fodder Type', labelTa: 'தீவன வகை', type: 'select', options: ['Super Napier', 'CO-4 Hybrid', 'Lucerne', 'Sorghum Grass', 'Other'], required: true },
        { name: 'quantity', label: 'Quantity', labelTa: 'அளவு', type: 'number', required: true, placeholder: '1000' },
        { name: 'unit', label: 'Unit', labelTa: 'அலகு', type: 'select', options: ['Sticks / Slips', 'Bundles', 'Kg', 'Ton'], required: true },
        { name: 'harvestDate', label: 'Fresh Harvest Date', labelTa: 'அறுவடை தேதி', type: 'date' }
      ]
    };
  }

  // 10. DRY FODDER
  if (slug.includes('dry-fodder')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'fodderType', label: 'Fodder Type', labelTa: 'உலர் தீவன வகை', type: 'text', required: true, placeholder: 'e.g. Groundnut Haulm / Maize Straw' },
        { name: 'quantity', label: 'Quantity', labelTa: 'அளவு', type: 'number', required: true },
        { name: 'unit', label: 'Unit', labelTa: 'அலகு', type: 'select', options: ['Kg', 'Ton', 'Bundle', 'Bale'], required: true },
        { name: 'storageCondition', label: 'Storage Condition', labelTa: 'சேமிப்பு நிலை', type: 'select', options: ['Dry Covered Shed', 'Open Yard', 'Compressed Baled'] }
      ]
    };
  }

  // 11. PADDY STRAW
  if (slug.includes('paddy-straw') || slug.includes('straw')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'quantity', label: 'Quantity', labelTa: 'அளவு', type: 'number', required: true, placeholder: '100' },
        { name: 'unit', label: 'Unit', labelTa: 'அலகு', type: 'select', options: ['Bundle (100 Bales)', 'Bale', 'Kg', 'Tractor Load'], required: true },
        { name: 'quality', label: 'Quality', labelTa: 'தரம்', type: 'select', options: ['Golden Dry', 'Fresh Cut', 'Standard'] },
        { name: 'storageCondition', label: 'Storage Condition', labelTa: 'சேமிப்பு நிலை', type: 'select', options: ['Covered Shed', 'Baled Outdoor', 'Fresh Field'] }
      ]
    };
  }

  // 12. FARM EQUIPMENT
  if (slug.includes('equipment')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'equipmentType', label: 'Equipment Type', labelTa: 'கருவி வகை', type: 'text', required: true, placeholder: 'e.g. Power Sprayer / Weeder / Pump' },
        { name: 'brand', label: 'Brand', labelTa: 'பிராண்ட்', type: 'text', placeholder: 'e.g. Honda / Aspee' },
        { name: 'condition', label: 'Condition', labelTa: 'நிலை', type: 'select', options: ['Brand New', 'Like New', 'Used - Good', 'Refurbished'], required: true },
        { name: 'usagePeriod', label: 'Age / Usage Period', labelTa: 'பயன்பாட்டு காலம்', type: 'text', placeholder: 'e.g. 6 Months / 2 Years' },
        { name: 'modelNumber', label: 'Model Number (Optional)', labelTa: 'மாடல் எண்', type: 'text' }
      ]
    };
  }

  // 13. FARM MACHINERY
  if (slug.includes('machinery')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'machineType', label: 'Machine Type', labelTa: 'இயந்திர வகை', type: 'select', options: ['Tractor', 'Harvester', 'Rotavator', 'Baler', 'Cultivator', 'Power Tiller', 'Other'], required: true },
        { name: 'brand', label: 'Brand', labelTa: 'பிராண்ட்', type: 'text', required: true, placeholder: 'e.g. Mahindra / TAFE / John Deere' },
        { name: 'model', label: 'Model Name / HP', labelTa: 'மாடல் பெயர் / HP', type: 'text', required: true, placeholder: 'e.g. 575 DI 45 HP' },
        { name: 'manufacturingYear', label: 'Manufacturing Year', labelTa: 'தயாரித்த ஆண்டு', type: 'number', placeholder: '2022' },
        { name: 'usageHours', label: 'Usage Hours (Hrs)', labelTa: 'பயன்படுத்திய மணிநேரம்', type: 'number', placeholder: '450' },
        { name: 'condition', label: 'Condition', labelTa: 'இயக்க நிலை', type: 'select', options: ['Excellent', 'Good', 'Fair - Needs Service'], required: true }
      ]
    };
  }

  // 14. PLANTS & SAPLINGS
  if (slug.includes('plant') || slug.includes('sapling')) {
    return {
      isLivestock: false,
      customFields: [
        { name: 'plantType', label: 'Plant / Tree Type', labelTa: 'செடி / மர வகை', type: 'text', required: true, placeholder: 'e.g. Coconut Sapling / Mango / Teak' },
        { name: 'variety', label: 'Variety', labelTa: 'ரகம்', type: 'text', placeholder: 'e.g. West Coast Tall / Alphonso' },
        { name: 'age', label: 'Age (Months / Years)', labelTa: 'வயது', type: 'text', placeholder: 'e.g. 6 Months' },
        { name: 'quantity', label: 'Quantity Available', labelTa: 'கிடைக்கும் அளவு', type: 'number', required: true, placeholder: '500' },
        { name: 'potBagSize', label: 'Pot / Cover Bag Size', labelTa: 'பை அளவு', type: 'text', placeholder: 'e.g. 5 kg Polybag' },
        { name: 'growingCondition', label: 'Growing Condition', labelTa: 'வளர்ப்பு முறை', type: 'select', options: ['Nursery Raised', 'Grafted (ஒட்டு கன்று)', 'Tissue Culture', 'Organically Grown'] }
      ]
    };
  }

  // Default fallback
  return {
    isLivestock: false,
    customFields: [
      { name: 'quantity', label: 'Quantity', labelTa: 'அளவு', type: 'number' },
      { name: 'unit', label: 'Unit', labelTa: 'அலகு', type: 'text' }
    ]
  };
}
