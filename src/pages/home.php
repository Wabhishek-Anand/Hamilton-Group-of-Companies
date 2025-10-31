<!-- Hero Section -->
<section id="home" class="relative min-h-screen flex items-center pt-16">
    <!-- Background Image -->
    <div class="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc1NjAxODcyMXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Modern office building"
            class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-purple-800/60 to-indigo-900/70"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div class="max-w-3xl">
            <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Building Excellence Across
                <span class="block text-purple-300">Four Industries</span>
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-purple-100">
                From interior design to real estate, architecture to hospitality - 
                Hamilton Group delivers comprehensive solutions with unmatched expertise.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 mb-12">
                <a href="index.php?page=services" class="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-md transition-all duration-200 inline-flex items-center">
                    Explore Our Services
                    <i class="fas fa-arrow-right ml-2"></i>
                </a>
                <a href="index.php?page=portfolio" class="border-2 border-white text-white hover:bg-white hover:text-purple-900 px-8 py-3 rounded-md transition-all duration-200">
                    View Portfolio
                </a>
            </div>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div class="text-center">
                <div class="flex justify-center mb-3">
                    <i class="fas fa-users text-3xl text-purple-300"></i>
                </div>
                <div class="text-2xl font-bold mb-1">500+ Projects</div>
                <div class="text-purple-200">Completed</div>
            </div>
            <div class="text-center">
                <div class="flex justify-center mb-3">
                    <i class="fas fa-award text-3xl text-purple-300"></i>
                </div>
                <div class="text-2xl font-bold mb-1">15+ Years</div>
                <div class="text-purple-200">Experience</div>
            </div>
            <div class="text-center">
                <div class="flex justify-center mb-3">
                    <i class="fas fa-clock text-3xl text-purple-300"></i>
                </div>
                <div class="text-2xl font-bold mb-1">24/7</div>
                <div class="text-purple-200">Support</div>
            </div>
            <div class="text-center">
                <div class="flex justify-center mb-3">
                    <i class="fas fa-map-marker-alt text-3xl text-purple-300"></i>
                </div>
                <div class="text-2xl font-bold mb-1">Global</div>
                <div class="text-purple-200">Presence</div>
            </div>
        </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div class="animate-bounce">
            <div class="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                <div class="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
            </div>
        </div>
    </div>
</section>

<!-- Services Section -->
<?php include 'includes/services.php'; ?>

<!-- About Section -->
<?php include 'includes/about.php'; ?>

<!-- Portfolio Section -->
<?php include 'includes/portfolio.php'; ?>

<!-- Team Section -->
<?php include 'includes/team.php'; ?>

<!-- Testimonials Section -->
<?php include 'includes/testimonials.php'; ?>

<!-- Contact Section -->
<?php include 'includes/contact.php'; ?>