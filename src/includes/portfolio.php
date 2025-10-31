<section id="portfolio" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-purple-600 mb-4">
                Our Portfolio
            </h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our diverse collection of successful projects across all four divisions, 
                showcasing our commitment to excellence, innovation, and client satisfaction.
            </p>
        </div>

        <!-- Filter Tabs -->
        <div class="flex flex-wrap justify-center mb-12 space-x-2 space-y-2">
            <button class="portfolio-filter active bg-purple-600 text-white px-6 py-2 rounded-full transition-all duration-200" data-filter="all">
                All Projects
            </button>
            <button class="portfolio-filter bg-white text-purple-600 border border-purple-600 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-200" data-filter="interior">
                Interior Design
            </button>
            <button class="portfolio-filter bg-white text-purple-600 border border-purple-600 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-200" data-filter="real-estate">
                Real Estate
            </button>
            <button class="portfolio-filter bg-white text-purple-600 border border-purple-600 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-200" data-filter="architecture">
                Architecture
            </button>
            <button class="portfolio-filter bg-white text-purple-600 border border-purple-600 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-200" data-filter="hospitality">
                Hospitality
            </button>
        </div>

        <!-- Portfolio Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
            <!-- Interior Design Projects -->
            <div class="portfolio-item interior group" data-category="interior">
                <div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div class="relative h-64 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1vZGVybnxlbnwxfHx8fDE3NTYwMTkxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Luxury Apartment Interior"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <i class="fas fa-search text-2xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full mb-3">Interior Design</span>
                        <h3 class="text-xl font-semibold mb-2">Luxury Apartment Renovation</h3>
                        <p class="text-gray-600 text-sm mb-4">Complete interior transformation of a 3,000 sq ft penthouse featuring contemporary design elements and smart home integration.</p>
                        <div class="flex items-center justify-between">
                            <span class="text-purple-600 font-medium">Manhattan, NY</span>
                            <span class="text-gray-500 text-sm">2024</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Real Estate Projects -->
            <div class="portfolio-item real-estate group" data-category="real-estate">
                <div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div class="relative h-64 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwbW9kZXJufGVufDF8fHx8MTc1NjAxOTEwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Commercial Real Estate"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <i class="fas fa-search text-2xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full mb-3">Real Estate</span>
                        <h3 class="text-xl font-semibold mb-2">Downtown Office Complex</h3>
                        <p class="text-gray-600 text-sm mb-4">Strategic acquisition and development of a 50,000 sq ft mixed-use commercial property in the heart of downtown.</p>
                        <div class="flex items-center justify-between">
                            <span class="text-purple-600 font-medium">Chicago, IL</span>
                            <span class="text-gray-500 text-sm">2023</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Architecture Projects -->
            <div class="portfolio-item architecture group" data-category="architecture">
                <div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div class="relative h-64 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1577495508048-b635879837f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBtb2Rlcm58ZW58MXx8fHwxNzU2MDE5MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Modern Architecture"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <i class="fas fa-search text-2xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mb-3">Architecture</span>
                        <h3 class="text-xl font-semibold mb-2">Sustainable Corporate Headquarters</h3>
                        <p class="text-gray-600 text-sm mb-4">LEED Platinum certified office building featuring innovative sustainable design and cutting-edge technology integration.</p>
                        <div class="flex items-center justify-between">
                            <span class="text-purple-600 font-medium">San Francisco, CA</span>
                            <span class="text-gray-500 text-sm">2024</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Hospitality Projects -->
            <div class="portfolio-item hospitality group" data-category="hospitality">
                <div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div class="relative h-64 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbGl0eSUyMGRlc2lnbnxlbnwxfHx8fDE3NTYwMTkxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Luxury Hotel"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <i class="fas fa-search text-2xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full mb-3">Hospitality</span>
                        <h3 class="text-xl font-semibold mb-2">Boutique Hotel Redesign</h3>
                        <p class="text-gray-600 text-sm mb-4">Complete renovation of a historic 120-room boutique hotel, blending modern amenities with classic architectural elements.</p>
                        <div class="flex items-center justify-between">
                            <span class="text-purple-600 font-medium">Boston, MA</span>
                            <span class="text-gray-500 text-sm">2023</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- More projects... -->
            <div class="portfolio-item interior group" data-category="interior">
                <div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div class="relative h-64 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU2MDE5MjgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Restaurant Interior"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <i class="fas fa-search text-2xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full mb-3">Interior Design</span>
                        <h3 class="text-xl font-semibold mb-2">Fine Dining Restaurant</h3>
                        <p class="text-gray-600 text-sm mb-4">Elegant restaurant interior design creating an upscale dining atmosphere with custom lighting and artisanal finishes.</p>
                        <div class="flex items-center justify-between">
                            <span class="text-purple-600 font-medium">Miami, FL</span>
                            <span class="text-gray-500 text-sm">2024</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="portfolio-item architecture group" data-category="architecture">
                <div class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div class="relative h-64 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1448630360428-65456885c650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTYwMTkyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Residential Architecture"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <i class="fas fa-search text-2xl"></i>
                        </div>
                    </div>
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mb-3">Architecture</span>
                        <h3 class="text-xl font-semibold mb-2">Luxury Residential Complex</h3>
                        <p class="text-gray-600 text-sm mb-4">Modern residential development featuring 24 luxury condominiums with panoramic city views and premium amenities.</p>
                        <div class="flex items-center justify-between">
                            <span class="text-purple-600 font-medium">Los Angeles, CA</span>
                            <span class="text-gray-500 text-sm">2023</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Load More Button -->
        <div class="text-center mt-12">
            <a href="index.php?page=portfolio" class="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-md transition-all duration-200 inline-flex items-center">
                View Full Portfolio
                <i class="fas fa-arrow-right ml-2"></i>
            </a>
        </div>
    </div>
</section>

<script>
// Portfolio filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-purple-600', 'text-white');
                btn.classList.add('bg-white', 'text-purple-600', 'border', 'border-purple-600');
            });
            this.classList.add('active', 'bg-purple-600', 'text-white');
            this.classList.remove('bg-white', 'text-purple-600', 'border', 'border-purple-600');
            
            // Filter items
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});
</script>