<section id="contact" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-purple-600 mb-4">
                Contact Us
            </h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to start your next project? Get in touch with our team of experts 
                and discover how we can bring your vision to life across our four specialized divisions.
            </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <!-- Contact Form -->
            <div class="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl border border-purple-100">
                <h3 class="text-2xl font-semibold mb-6 text-gray-800">Send us a Message</h3>
                <form id="contact-form" class="space-y-6" method="post" action="contact_handler.php">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label for="first_name" class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                            <input 
                                type="text" 
                                id="first_name" 
                                name="first_name" 
                                required
                                class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                placeholder="John"
                            />
                        </div>
                        <div>
                            <label for="last_name" class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                            <input 
                                type="text" 
                                id="last_name" 
                                name="last_name" 
                                required
                                class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                                placeholder="Doe"
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            required
                            class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            placeholder="john@example.com"
                        />
                    </div>
                    
                    <div>
                        <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input 
                            type="tel" 
                            id="phone" 
                            name="phone"
                            class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            placeholder="+1 (555) 123-4567"
                        />
                    </div>
                    
                    <div>
                        <label for="service" class="block text-sm font-medium text-gray-700 mb-2">Service of Interest</label>
                        <select 
                            id="service" 
                            name="service" 
                            required
                            class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        >
                            <option value="">Select a service</option>
                            <option value="interior-design">Interior Design</option>
                            <option value="real-estate">Real Estate</option>
                            <option value="architecture">Architecture</option>
                            <option value="hospitality">Hospitality</option>
                            <option value="multiple">Multiple Services</option>
                            <option value="consultation">General Consultation</option>
                        </select>
                    </div>
                    
                    <div>
                        <label for="project_budget" class="block text-sm font-medium text-gray-700 mb-2">Project Budget</label>
                        <select 
                            id="project_budget" 
                            name="project_budget"
                            class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        >
                            <option value="">Select budget range</option>
                            <option value="under-50k">Under $50,000</option>
                            <option value="50k-100k">$50,000 - $100,000</option>
                            <option value="100k-250k">$100,000 - $250,000</option>
                            <option value="250k-500k">$250,000 - $500,000</option>
                            <option value="500k-1m">$500,000 - $1,000,000</option>
                            <option value="over-1m">Over $1,000,000</option>
                        </select>
                    </div>
                    
                    <div>
                        <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Project Details</label>
                        <textarea 
                            id="message" 
                            name="message" 
                            rows="4" 
                            required
                            class="w-full px-4 py-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            placeholder="Tell us about your project, timeline, and any specific requirements..."
                        ></textarea>
                    </div>
                    
                    <button 
                        type="submit" 
                        class="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 px-6 rounded-lg transition-all duration-200 font-medium"
                    >
                        Send Message
                    </button>
                </form>
            </div>
            
            <!-- Contact Information -->
            <div class="space-y-8">
                <div>
                    <h3 class="text-2xl font-semibold mb-6 text-gray-800">Get in Touch</h3>
                    <p class="text-gray-600 mb-8">
                        We're here to help bring your vision to life. Contact us through any of the 
                        methods below or fill out the form to get started on your project.
                    </p>
                </div>
                
                <!-- Contact Methods -->
                <div class="space-y-6">
                    <div class="flex items-start space-x-4">
                        <div class="bg-purple-100 p-3 rounded-xl">
                            <i class="fas fa-map-marker-alt text-purple-600 text-xl"></i>
                        </div>
                        <div>
                            <h4 class="font-semibold text-lg mb-1">Visit Our Office</h4>
                            <p class="text-gray-600">
                                123 Design District<br>
                                New York, NY 10001<br>
                                United States
                            </p>
                        </div>
                    </div>
                    
                    <div class="flex items-start space-x-4">
                        <div class="bg-purple-100 p-3 rounded-xl">
                            <i class="fas fa-phone text-purple-600 text-xl"></i>
                        </div>
                        <div>
                            <h4 class="font-semibold text-lg mb-1">Call Us</h4>
                            <p class="text-gray-600">
                                Main: +1 (555) 123-4567<br>
                                Emergency: +1 (555) 987-6543
                            </p>
                        </div>
                    </div>
                    
                    <div class="flex items-start space-x-4">
                        <div class="bg-purple-100 p-3 rounded-xl">
                            <i class="fas fa-envelope text-purple-600 text-xl"></i>
                        </div>
                        <div>
                            <h4 class="font-semibold text-lg mb-1">Email Us</h4>
                            <p class="text-gray-600">
                                General: info@hamiltongroup.com<br>
                                Projects: projects@hamiltongroup.com
                            </p>
                        </div>
                    </div>
                    
                    <div class="flex items-start space-x-4">
                        <div class="bg-purple-100 p-3 rounded-xl">
                            <i class="fas fa-clock text-purple-600 text-xl"></i>
                        </div>
                        <div>
                            <h4 class="font-semibold text-lg mb-1">Office Hours</h4>
                            <p class="text-gray-600">
                                Monday - Friday: 8:00 AM - 6:00 PM<br>
                                Saturday: 10:00 AM - 4:00 PM<br>
                                Sunday: Closed
                            </p>
                        </div>
                    </div>
                </div>
                
                <!-- Social Links -->
                <div class="pt-8 border-t border-gray-200">
                    <h4 class="font-semibold text-lg mb-4">Follow Us</h4>
                    <div class="flex space-x-4">
                        <a href="#" class="bg-purple-100 p-3 rounded-full hover:bg-purple-200 transition-colors duration-200">
                            <i class="fab fa-facebook-f text-purple-600"></i>
                        </a>
                        <a href="#" class="bg-purple-100 p-3 rounded-full hover:bg-purple-200 transition-colors duration-200">
                            <i class="fab fa-twitter text-purple-600"></i>
                        </a>
                        <a href="#" class="bg-purple-100 p-3 rounded-full hover:bg-purple-200 transition-colors duration-200">
                            <i class="fab fa-linkedin-in text-purple-600"></i>
                        </a>
                        <a href="#" class="bg-purple-100 p-3 rounded-full hover:bg-purple-200 transition-colors duration-200">
                            <i class="fab fa-instagram text-purple-600"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Map Section -->
        <div class="mt-16">
            <h3 class="text-2xl font-semibold mb-6 text-center text-gray-800">Find Us</h3>
            <div class="bg-gray-200 h-96 rounded-2xl flex items-center justify-center">
                <div class="text-center text-gray-500">
                    <i class="fas fa-map-marked-alt text-4xl mb-4"></i>
                    <p>Interactive map would be embedded here</p>
                    <p class="text-sm">Google Maps or similar service integration</p>
                </div>
            </div>
        </div>
    </div>
</section>