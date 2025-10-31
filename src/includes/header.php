<?php
// Function to check if current page is active
function isActivePage($current_page, $check_page) {
    return $current_page === $check_page ? 'text-purple-600 font-medium' : 'text-gray-700 hover:text-purple-600';
}

$current_page = isset($_GET['page']) ? $_GET['page'] : 'home';
?>

<header class="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-purple-200 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <a href="index.php" class="flex-shrink-0">
                <h1 class="text-2xl font-bold text-purple-600">
                    Hamilton Group
                </h1>
                <p class="text-xs text-gray-600 -mt-1">of Companies</p>
            </a>

            <!-- Desktop Navigation -->
            <nav class="hidden md:flex space-x-8">
                <a href="index.php" class="<?php echo isActivePage($current_page, 'home'); ?> transition-colors duration-200">
                    Home
                </a>
                <a href="index.php?page=services" class="<?php echo isActivePage($current_page, 'services'); ?> transition-colors duration-200">
                    Services
                </a>
                <a href="index.php?page=about" class="<?php echo isActivePage($current_page, 'about'); ?> transition-colors duration-200">
                    About
                </a>
                <a href="index.php?page=portfolio" class="<?php echo isActivePage($current_page, 'portfolio'); ?> transition-colors duration-200">
                    Portfolio
                </a>
                <a href="index.php?page=team" class="<?php echo isActivePage($current_page, 'team'); ?> transition-colors duration-200">
                    Team
                </a>
                <a href="index.php?page=contact" class="<?php echo isActivePage($current_page, 'contact'); ?> transition-colors duration-200">
                    Contact
                </a>
            </nav>

            <!-- CTA Button -->
            <div class="hidden md:block">
                <a href="index.php?page=contact" class="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-2 rounded-md transition-all duration-200">
                    Get Quote
                </a>
            </div>

            <!-- Mobile menu button -->
            <div class="md:hidden">
                <button id="mobile-menu-button" class="text-gray-700 hover:text-purple-600 focus:outline-none">
                    <i class="fas fa-bars h-6 w-6"></i>
                </button>
            </div>
        </div>

        <!-- Mobile Navigation -->
        <div id="mobile-menu" class="md:hidden hidden">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                <a href="index.php" class="<?php echo isActivePage($current_page, 'home'); ?> block px-3 py-2 transition-colors duration-200">
                    Home
                </a>
                <a href="index.php?page=services" class="<?php echo isActivePage($current_page, 'services'); ?> block px-3 py-2 transition-colors duration-200">
                    Services
                </a>
                <a href="index.php?page=about" class="<?php echo isActivePage($current_page, 'about'); ?> block px-3 py-2 transition-colors duration-200">
                    About
                </a>
                <a href="index.php?page=portfolio" class="<?php echo isActivePage($current_page, 'portfolio'); ?> block px-3 py-2 transition-colors duration-200">
                    Portfolio
                </a>
                <a href="index.php?page=team" class="<?php echo isActivePage($current_page, 'team'); ?> block px-3 py-2 transition-colors duration-200">
                    Team
                </a>
                <a href="index.php?page=contact" class="<?php echo isActivePage($current_page, 'contact'); ?> block px-3 py-2 transition-colors duration-200">
                    Contact
                </a>
                <div class="px-3 py-2">
                    <a href="index.php?page=contact" class="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-2 rounded-md transition-all duration-200 inline-block text-center">
                        Get Quote
                    </a>
                </div>
            </div>
        </div>
    </div>
</header>