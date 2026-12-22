export const COUNTRY_CITIES_MAP = {
  Australia: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra', 'Gold Coast', 'Hobart'],
  Austria: ['Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck'],
  Bangladesh: ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Cumilla'],
  Belgium: ['Brussels', 'Antwerp', 'Ghent', 'Bruges', 'Leuven', 'Liege'],
  Brazil: ['Sao Paulo', 'Rio de Janeiro', 'Brasilia', 'Belo Horizonte', 'Curitiba', 'Porto Alegre', 'Recife'],
  Canada: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa', 'Edmonton', 'Waterloo', 'Quebec City', 'Halifax'],
  China: ['Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou', 'Hangzhou', 'Chengdu', 'Nanjing', 'Suzhou'],
  Denmark: ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg'],
  Egypt: ['Cairo', 'Alexandria', 'Giza', 'Sharm El Sheikh', 'Luxor'],
  Finland: ['Helsinki', 'Espoo', 'Tampere', 'Turku', 'Oulu'],
  France: ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes', 'Bordeaux', 'Lille'],
  Germany: ['Berlin', 'Munich', 'Frankfurt', 'Hamburg', 'Cologne', 'Stuttgart', 'Dusseldorf', 'Leipzig'],
  India: [
    'Bengaluru',
    'Mumbai',
    'New Delhi',
    'Delhi',
    'Hyderabad',
    'Chennai',
    'Pune',
    'Kolkata',
    'Ahmedabad',
    'Jaipur',
    'Kochi',
    'Mangaluru',
    'Mysuru',
    'Surat',
    'Chandigarh',
    'Gurugram',
    'Noida',
    'Indore',
    'Lucknow',
    'Nagpur',
    'Coimbatore',
    'Thiruvananthapuram',
    'Visakhapatnam',
    'Vadodara',
    'Bhubaneswar',
    'Bhopal',
    'Patna',
    'Udupi',
  ],
  Indonesia: ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Denpasar', 'Yogyakarta'],
  Ireland: ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford'],
  Israel: ['Tel Aviv', 'Jerusalem', 'Haifa', 'Herzliya', 'Beer Sheva'],
  Italy: ['Milan', 'Rome', 'Turin', 'Florence', 'Bologna', 'Naples', 'Venice'],
  Japan: ['Tokyo', 'Osaka', 'Yokohama', 'Kyoto', 'Fukuoka', 'Nagoya', 'Sapporo'],
  Malaysia: ['Kuala Lumpur', 'George Town', 'Johor Bahru', 'Putrajaya', 'Kota Kinabalu'],
  Mexico: ['Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana', 'Merida'],
  Nepal: ['Kathmandu', 'Pokhara', 'Lalitpur', 'Biratnagar', 'Bharatpur'],
  Netherlands: ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Groningen'],
  'New Zealand': ['Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Dunedin'],
  Norway: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger'],
  Pakistan: ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan'],
  Philippines: ['Manila', 'Cebu City', 'Davao City', 'Makati', 'Quezon City', 'Taguig'],
  Poland: ['Warsaw', 'Krakow', 'Wroclaw', 'Gdansk', 'Poznan'],
  Portugal: ['Lisbon', 'Porto', 'Braga', 'Coimbra', 'Faro'],
  Qatar: ['Doha', 'Al Wakrah', 'Al Khor', 'Lusail'],
  'Saudi Arabia': ['Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Mecca', 'Medina'],
  Singapore: ['Singapore', 'Jurong East', 'Tampines', 'Woodlands', 'Punggol'],
  'South Africa': ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Gqeberha'],
  'South Korea': ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Suwon'],
  Spain: ['Madrid', 'Barcelona', 'Valencia', 'Seville', 'Bilbao', 'Malaga'],
  'Sri Lanka': ['Colombo', 'Kandy', 'Galle', 'Negombo', 'Jaffna'],
  Sweden: ['Stockholm', 'Gothenburg', 'Malmo', 'Uppsala', 'Lund'],
  Switzerland: ['Zurich', 'Geneva', 'Basel', 'Bern', 'Lausanne', 'Zug'],
  Thailand: ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya', 'Khon Kaen'],
  'United Arab Emirates': ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah'],
  'United Kingdom': ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Leeds', 'Bristol', 'Glasgow', 'Cambridge', 'Oxford'],
  'United States': [
    'New York',
    'San Francisco',
    'Seattle',
    'Austin',
    'Boston',
    'Chicago',
    'Los Angeles',
    'San Diego',
    'San Jose',
    'Denver',
    'Atlanta',
    'Dallas',
    'Washington',
    'Miami',
    'Houston',
    'Minneapolis',
  ],
  Vietnam: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hai Phong', 'Can Tho'],
};

export const COUNTRY_OPTIONS = Object.keys(COUNTRY_CITIES_MAP).sort((a, b) => a.localeCompare(b));

export const ALL_CITY_OPTIONS = Object.entries(COUNTRY_CITIES_MAP)
  .flatMap(([country, cities]) => cities.map((city) => ({ city, country })))
  .sort((a, b) => a.city.localeCompare(b.city));

export function getCitiesForCountry(country) {
  const clean = String(country || '').trim();
  if (clean && COUNTRY_CITIES_MAP[clean]) {
    return COUNTRY_CITIES_MAP[clean].map((city) => ({ city, country: clean }));
  }
  return ALL_CITY_OPTIONS;
}

export function shouldResetCityForCountry(currentCity, nextCountry) {
  const cleanCity = String(currentCity || '').trim().toLowerCase();
  const cleanCountry = String(nextCountry || '').trim();
  if (!cleanCity || !cleanCountry || !COUNTRY_CITIES_MAP[cleanCountry]) {
    return false;
  }
  const matchesNextCountry = COUNTRY_CITIES_MAP[cleanCountry].some(
    (c) => c.toLowerCase() === cleanCity,
  );
  if (matchesNextCountry) return false;
  return ALL_CITY_OPTIONS.some((item) => item.city.toLowerCase() === cleanCity);
}
