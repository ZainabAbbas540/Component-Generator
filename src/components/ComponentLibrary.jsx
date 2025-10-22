export const componentLibrary = [
    // --- FOUNDATIONAL COMPONENTS ---
    {
        id: 'modern-button',
        name: 'Modern Button',
        description: 'A sleek button with a gradient background and hover effect.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Button - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <button class="px-8 py-4 text-white font-semibold rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform hover:-translate-y-1 transition-transform duration-300 ease-in-out shadow-lg">
        Click Me
    </button>
</body>
</html>`
        }
    },
    {
        id: 'login-form',
        name: 'Login Form',
        description: 'A responsive and modern login form component.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Form - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen p-4">
    <div class="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 class="text-3xl font-bold text-center text-gray-800 mb-6">Welcome Back!</h2>
        <form>
            <div class="mb-4">
                <label for="email" class="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                <input type="email" id="email" class="shadow-inner appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="you@example.com">
            </div>
            <div class="mb-6">
                <label for="password" class="block text-gray-700 text-sm font-bold mb-2">Password</label>
                <input type="password" id="password" class="shadow-inner appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="******************">
            </div>
            <button class="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-colors duration-300" type="button">
                Sign In
            </button>
        </form>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'animated-toggle',
        name: 'Animated Toggle Switch',
        description: 'A sleek and modern on/off switch, ideal for settings panels.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animated Toggle - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div x-data="{ enabled: true }" class="flex items-center space-x-4">
        <span class="text-gray-600 font-medium">Notifications</span>
        <button 
            @click="enabled = !enabled" 
            :class="enabled ? 'bg-blue-600' : 'bg-gray-300'" 
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            <span 
                :class="enabled ? 'translate-x-6' : 'translate-x-1'" 
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300">
            </span>
        </button>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'loading-skeletons',
        name: 'Loading Skeletons',
        description: 'Animated placeholders to improve the user experience during loading states.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Loading Skeletons - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-white flex items-center justify-center h-screen p-4">
    <div class="w-full max-w-sm rounded-lg border border-gray-200 shadow-md p-4">
        <div class="animate-pulse flex space-x-4">
            <div class="rounded-full bg-gray-300 h-12 w-12"></div>
            <div class="flex-1 space-y-4 py-1">
                <div class="h-4 bg-gray-300 rounded w-3/4"></div>
                <div class="space-y-2">
                    <div class="h-4 bg-gray-300 rounded"></div>
                    <div class="h-4 bg-gray-300 rounded w-5/6"></div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    
    // --- LAYOUT & SECTION COMPONENTS ---
    {
        id: 'hero-section',
        name: 'Responsive Hero Section',
        description: 'A modern hero section with a gradient headline and animated CTA.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hero Section - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-900 text-white">
    <div class="container mx-auto px-6 py-24 text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Build Stunning Interfaces 
            <span class="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                Instantly
            </span>
        </h1>
        <p class="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Leverage a curated library of beautifully designed components to bring your ideas to life faster than ever before.
        </p>
        <div class="flex justify-center">
            <a href="#" class="px-8 py-4 text-white font-semibold rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg">
                Get Started Now
            </a>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'animated-navbar',
        name: 'Animated Navigation Bar',
        description: 'A sticky navbar that changes on scroll, with a mobile hamburger menu.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animated Navbar - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 h-[200vh]">
    <header 
        x-data="{ scrolled: false, mobileMenuOpen: false }" 
        @scroll.window="scrolled = (window.pageYOffset > 50)" 
        :class="{ 'bg-white shadow-lg backdrop-blur-lg bg-opacity-80': scrolled, 'bg-transparent': !scrolled }" 
        class="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
            <div class="text-2xl font-bold text-gray-800">GenUI</div>
            <div class="hidden md:flex space-x-6">
                <a href="#" class="text-gray-600 hover:text-purple-600 transition-colors">Features</a>
                <a href="#" class="text-gray-600 hover:text-purple-600 transition-colors">Pricing</a>
                <a href="#" class="text-gray-600 hover:text-purple-600 transition-colors">About</a>
            </div>
            <div class="md:hidden">
                <button @click="mobileMenuOpen = !mobileMenuOpen" class="text-gray-800 focus:outline-none">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path :class="{'hidden': mobileMenuOpen, 'inline-block': !mobileMenuOpen }" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        <path :class="{'hidden': !mobileMenuOpen, 'inline-block': mobileMenuOpen }" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        </nav>
        <div x-show="mobileMenuOpen" x-transition class="md:hidden bg-white">
            <a href="#" class="block py-2 px-6 text-gray-600 hover:bg-gray-100">Features</a>
            <a href="#" class="block py-2 px-6 text-gray-600 hover:bg-gray-100">Pricing</a>
            <a href="#" class="block py-2 px-6 text-gray-600 hover:bg-gray-100">About</a>
        </div>
    </header>
    <div class="h-screen flex items-center justify-center">
        <h1 class="text-3xl text-gray-700">Scroll down to see the effect</h1>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'feature-grid',
        name: 'Feature Grid',
        description: 'A grid of cards that reveal more information on hover.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Feature Grid - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <div class="container mx-auto px-6 py-20">
        <div class="text-center mb-12">
            <h2 class="text-4xl font-extrabold text-gray-800">Why Choose Us?</h2>
            <p class="text-lg text-gray-600 mt-2">Everything you need to succeed.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="group bg-white rounded-lg shadow-lg p-6 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <div class="flex items-center mb-4">
                    <div class="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800">Lightning Fast</h3>
                </div>
                <p class="text-gray-600">Experience blazing fast performance and instant response times.</p>
                <p class="text-purple-600 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn More &rarr;</p>
            </div>
            <div class="group bg-white rounded-lg shadow-lg p-6 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <div class="flex items-center mb-4">
                    <div class="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800">Rock-Solid Security</h3>
                </div>
                <p class="text-gray-600">Your data is protected with enterprise-grade security protocols.</p>
                <p class="text-green-600 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn More &rarr;</p>
            </div>
            <div class="group bg-white rounded-lg shadow-lg p-6 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <div class="flex items-center mb-4">
                    <div class="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9"></path></svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800">Global Scalability</h3>
                </div>
                <p class="text-gray-600">Our infrastructure scales with you, no matter how fast you grow.</p>
                <p class="text-blue-600 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn More &rarr;</p>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'pricing-cards',
        name: 'Pricing Cards',
        description: 'Cards with hover lift and an animated "Most Popular" badge.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pricing Cards - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen">
    <div class="container mx-auto px-6 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-transform duration-300">
                <h3 class="text-2xl font-bold text-gray-800 mb-4">Basic</h3>
                <p class="text-gray-500 mb-6">For individuals starting out.</p>
                <div class="text-4xl font-extrabold text-gray-900 mb-6">$10<span class="text-lg font-medium text-gray-500">/mo</span></div>
                <ul class="space-y-3 text-gray-600 mb-8">
                    <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>10 Projects</li>
                </ul>
                <button class="w-full bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-300 transition-colors">Choose Plan</button>
            </div>
            <div class="relative bg-white rounded-lg shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300 border-2 border-purple-500">
                <div class="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">Most Popular</div>
                <h3 class="text-2xl font-bold text-gray-800 mb-4">Pro</h3>
                <p class="text-gray-500 mb-6">For professionals and small teams.</p>
                <div class="text-4xl font-extrabold text-gray-900 mb-6">$25<span class="text-lg font-medium text-gray-500">/mo</span></div>
                <ul class="space-y-3 text-gray-600 mb-8">
                    <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>Unlimited Projects</li>
                    <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>Priority Support</li>
                </ul>
                <button class="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition-colors">Choose Plan</button>
            </div>
            <div class="bg-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-transform duration-300">
                <h3 class="text-2xl font-bold text-gray-800 mb-4">Enterprise</h3>
                <p class="text-gray-500 mb-6">For large scale organizations.</p>
                <div class="text-4xl font-extrabold text-gray-900 mb-6">Contact Us</div>
                <ul class="space-y-3 text-gray-600 mb-8">
                    <li class="flex items-center"><svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>Dedicated Infrastructure</li>
                </ul>
                <button class="w-full bg-gray-800 text-white font-semibold py-3 rounded-lg hover:bg-gray-900 transition-colors">Contact Sales</button>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    
    // --- INTERACTIVE COMPONENTS ---
    {
        id: 'modal-dialog',
        name: 'Modal Dialog',
        description: 'An animated modal with overlay, close button, and focus trap.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modal Dialog - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/@alpinejs/focus@3.x.x/dist/cdn.min.js" defer></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div x-data="{ open: false }">
        <button @click="open = true" class="px-6 py-3 text-white font-semibold rounded-lg bg-blue-600 hover:bg-blue-700">Open Modal</button>

        <div x-show="open" x-cloak class="fixed inset-0 z-50 flex items-center justify-center">
            <div x-show="open" x-transition:enter="ease-out duration-300" x-transition:enter-start="opacity-0" x-transition:enter-end="opacity-100" x-transition:leave="ease-in duration-200" x-transition:leave-start="opacity-100" x-transition:leave-end="opacity-0" class="absolute inset-0 bg-gray-900 bg-opacity-50"></div>
            
            <div 
                x-show="open"
                x-trap.inert.noscroll="open"
                @keydown.escape.window="open = false"
                x-transition:enter="ease-out duration-300"
                x-transition:enter-start="opacity-0 scale-95"
                x-transition:enter-end="opacity-100 scale-100"
                x-transition:leave="ease-in duration-200"
                x-transition:leave-start="opacity-100 scale-100"
                x-transition:leave-end="opacity-0 scale-95"
                class="relative bg-white rounded-lg shadow-xl w-full max-w-lg p-6">
                <h3 class="text-2xl font-bold text-gray-800 mb-4">Modal Title</h3>
                <p class="text-gray-600 mb-6">Press the Escape key or click the button below to close it.</p>
                <div class="flex justify-end">
                    <button @click="open = false" class="px-5 py-2 text-white font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Close</button>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'animated-tabs',
        name: 'Animated Tabs',
        description: 'Clean, modern tabs with smooth transitions between content.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animated Tabs - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen p-4">
    <div x-data="{ activeTab: 1 }" class="w-full max-w-lg bg-white rounded-lg shadow-md p-6">
        <div class="flex border-b border-gray-200 mb-4">
            <button @click="activeTab = 1" :class="{ 'border-purple-500 text-purple-600': activeTab === 1, 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300': activeTab !== 1 }" class="w-1/3 py-2 px-1 text-center border-b-2 font-medium text-sm focus:outline-none">Profile</button>
            <button @click="activeTab = 2" :class="{ 'border-purple-500 text-purple-600': activeTab === 2, 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300': activeTab !== 2 }" class="w-1/3 py-2 px-1 text-center border-b-2 font-medium text-sm focus:outline-none">Settings</button>
            <button @click="activeTab = 3" :class="{ 'border-purple-500 text-purple-600': activeTab === 3, 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300': activeTab !== 3 }" class="w-1/3 py-2 px-1 text-center border-b-2 font-medium text-sm focus:outline-none">Notifications</button>
        </div>
        <div class="text-gray-600">
            <div x-show="activeTab === 1" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform -translate-x-4" x-transition:enter-end="opacity-100 transform translate-x-0">
                <p>This is the profile content. Here you can display user information, statistics, and more.</p>
            </div>
            <div x-show="activeTab === 2" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform translate-x-4" x-transition:enter-end="opacity-100 transform translate-x-0">
                <p>This is the settings content. Users can configure their preferences and application settings here.</p>
            </div>
            <div x-show="activeTab === 3" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform translate-x-4" x-transition:enter-end="opacity-100 transform translate-x-0">
                <p>This is the notifications content. A list of recent notifications or alerts would be displayed here.</p>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'carousel-slider',
        name: 'Carousel / Slider',
        description: 'An accessible image carousel with animated transitions.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carousel - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div x-data="{ activeSlide: 1, slides: [1, 2, 3, 4] }" class="relative w-full max-w-2xl mx-auto">
        <div class="relative overflow-hidden rounded-lg h-96">
            <template x-for="slide in slides" :key="slide">
                <div 
                    x-show="activeSlide === slide" 
                    x-transition:enter="transition ease-out duration-500" 
                    x-transition:enter-start="opacity-0 transform scale-95" 
                    x-transition:enter-end="opacity-100 transform scale-100" 
                    x-transition:leave="transition ease-in duration-300" 
                    x-transition:leave-start="opacity-100 transform scale-100" 
                    x-transition:leave-end="opacity-0 transform scale-95" 
                    class="absolute inset-0">
                    <img :src="'https://picsum.photos/seed/' + slide + '/800/600'" class="w-full h-full object-cover" alt="Slide Image">
                </div>
            </template>
        </div>
        <div class="absolute inset-0 flex items-center justify-between px-4">
            <button @click="activeSlide = activeSlide === 1 ? slides.length : activeSlide - 1" class="bg-white bg-opacity-50 text-gray-800 rounded-full h-10 w-10 flex items-center justify-center hover:bg-opacity-75 transition">&larr;</button>
            <button @click="activeSlide = activeSlide === slides.length ? 1 : activeSlide + 1" class="bg-white bg-opacity-50 text-gray-800 rounded-full h-10 w-10 flex items-center justify-center hover:bg-opacity-75 transition">&rarr;</button>
        </div>
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            <template x-for="slide in slides" :key="slide">
                <button @click="activeSlide = slide" :class="{'bg-white': activeSlide === slide, 'bg-white bg-opacity-50': activeSlide !== slide}" class="h-2 w-2 rounded-full hover:bg-white transition"></button>
            </template>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'toast-notification',
        name: 'Toast Notifications',
        description: 'Subtle, animated notifications that slide in and out.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Toast Notifications - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100">
    <div x-data="{ toasts: [], addToast(message) { this.toasts.push({ id: Date.now(), message }); setTimeout(() => this.removeToast(), 3000); }, removeToast() { this.toasts.shift(); } }" class="p-8">
        <button @click="addToast('Your profile has been updated!')" class="px-4 py-2 bg-blue-600 text-white rounded-lg">Show Toast</button>
        
        <div class="fixed top-4 right-4 space-y-2 z-50">
            <template x-for="toast in toasts" :key="toast.id">
                <div 
                    x-show="true" 
                    x-transition:enter="transition ease-out duration-300" 
                    x-transition:enter-start="transform opacity-0 translate-x-full" 
                    x-transition:enter-end="transform opacity-100 translate-x-0" 
                    x-transition:leave="transition ease-in duration-300" 
                    x-transition:leave-start="transform opacity-100" 
                    x-transition:leave-end="transform opacity-0 translate-x-full" 
                    class="bg-gray-800 text-white text-sm font-semibold rounded-lg shadow-lg py-3 px-5 flex items-center">
                    <svg class="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    <span x-text="toast.message"></span>
                </div>
            </template>
        </div>
    </div>
</body>
</html>`
        }
    },
    
    // --- CARD & GRID COMPONENTS ---
    {
        id: 'glassmorphism-card',
        name: 'Glassmorphism Card',
        description: 'A card with a frosted-glass effect, perfect for modern dashboards.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Glassmorphism Card - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="flex items-center justify-center h-screen bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1920');">
    <div class="w-96 p-8 bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl border border-white border-opacity-20 shadow-lg text-white text-center">
        <h2 class="text-3xl font-bold mb-4">Glassmorphism UI</h2>
        <p>This modern UI trend uses background blur to create a frosted glass effect, adding depth and style to your interface.</p>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'profile-card',
        name: 'Profile Card',
        description: 'A simple and elegant card for displaying user profile information.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile Card - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div class="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-md">
        <div class="flex flex-col items-center py-10">
            <img class="w-24 h-24 mb-3 rounded-full shadow-lg" src="https://i.pravatar.cc/150?img=58" alt="Bonnie image"/>
            <h5 class="mb-1 text-xl font-medium text-gray-900">Bonnie Green</h5>
            <span class="text-sm text-gray-500">Visual Designer</span>
            <div class="flex mt-4 space-x-3 md:mt-6">
                <a href="#" class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">Add friend</a>
                <a href="#" class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200">Message</a>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'testimonial-cards',
        name: 'Testimonial Cards',
        description: 'Clean and modern cards for displaying user testimonials and social proof.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Testimonial Cards - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">
    <div class="container mx-auto px-6 py-20">
        <div class="text-center mb-12">
            <h2 class="text-4xl font-extrabold text-gray-800">Loved by Developers Worldwide</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white rounded-lg shadow-lg p-6">
                <p class="text-gray-600 italic mb-4">"This is a game-changer. It saved us hundreds of hours of development time. Highly recommended!"</p>
                <div class="flex items-center">
                    <img class="w-12 h-12 rounded-full mr-4" src="https://i.pravatar.cc/150?img=1" alt="Avatar">
                    <div>
                        <p class="font-bold text-gray-800">Sarah D.</p>
                        <p class="text-sm text-gray-500">CEO, Tech Innovations</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-lg p-6">
                <p class="text-gray-600 italic mb-4">"The documentation is clear, the components are beautiful, and the support is top-notch."</p>
                <div class="flex items-center">
                    <img class="w-12 h-12 rounded-full mr-4" src="https://i.pravatar.cc/150?img=2" alt="Avatar">
                    <div>
                        <p class="font-bold text-gray-800">Mike R.</p>
                        <p class="text-sm text-gray-500">Lead Developer, Startup Co.</p>
                    </div>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-lg p-6">
                <p class="text-gray-600 italic mb-4">"An indispensable tool for our design system. It has dramatically improved our workflow."</p>
                <div class="flex items-center">
                    <img class="w-12 h-12 rounded-full mr-4" src="https://i.pravatar.cc/150?img=3" alt="Avatar">
                    <div>
                        <p class="font-bold text-gray-800">Jessica L.</p>
                        <p class="text-sm text-gray-500">Product Manager, SaaS Inc.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'cta-card',
        name: 'Multi-state CTA Card',
        description: 'A call-to-action card that visually confirms user interaction.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CTA Card - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div x-data="{ subscribed: false }" class="w-full max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
        <div x-show="!subscribed">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Subscribe to Our Newsletter</h3>
            <p class="text-gray-600 mb-6">Get the latest news, articles, and resources, sent to your inbox weekly.</p>
            <button @click="subscribed = true" class="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition-colors">Subscribe</button>
        </div>
        <div x-show="subscribed" x-transition:enter="transition ease-out duration-300" x-transition:enter-start="opacity-0 transform scale-95" x-transition:enter-end="opacity-100 transform scale-100">
            <div class="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center mb-4">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-800">You're Subscribed!</h3>
            <p class="text-gray-600 mt-2">Thanks for joining our newsletter. Look for a welcome email in your inbox soon!</p>
        </div>
    </div>
</body>
</html>`
        }
    },

    // --- FORM & INPUT COMPONENTS ---
    {
        id: 'contact-form',
        name: 'Contact Form',
        description: 'A clean contact form with animated input focus and validation feedback.',
        code: {
            'html-tailwind-js': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js" defer></script>
</head>
<body class="bg-gray-100 flex items-center justify-center min-h-screen p-4">
    <div class="w-full max-w-lg bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-3xl font-bold text-center text-gray-800 mb-8">Get in Touch</h2>
        <form x-data="{ name: '', email: '', message: '' }">
            <div class="mb-6 relative">
                <input type="text" x-model="name" class="peer w-full border-b-2 border-gray-300 py-2 placeholder-transparent focus:outline-none focus:border-purple-600 transition-colors">
                <label class="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-purple-600 peer-focus:text-sm">Full Name</label>
            </div>
            <div class="mb-6 relative">
                <input type="email" x-model="email" class="peer w-full border-b-2 border-gray-300 py-2 placeholder-transparent focus:outline-none focus:border-purple-600 transition-colors">
                <label class="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-purple-600 peer-focus:text-sm">Email Address</label>
                <p x-show="email && !/^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$/.test(email)" class="text-red-500 text-xs mt-1">Please enter a valid email.</p>
            </div>
            <div class="mb-8 relative">
                <textarea x-model="message" rows="4" class="peer w-full border-b-2 border-gray-300 py-2 placeholder-transparent focus:outline-none focus:border-purple-600 transition-colors"></textarea>
                <label class="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-purple-600 peer-focus:text-sm">Your Message</label>
            </div>
            <button class="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300" type="submit">Send Message</button>
        </form>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'animated-search',
        name: 'Animated Search Bar',
        description: 'A search input that elegantly expands on focus.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Animated Search - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div class="relative">
        <input type="text" class="w-64 h-12 pl-12 pr-4 rounded-full border-2 border-gray-300 focus:w-80 focus:border-blue-500 focus:outline-none transition-all duration-300" placeholder="Search...">
        <div class="absolute top-0 left-0 h-full w-12 flex items-center justify-center text-gray-400">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
    </div>
</body>
</html>`
        }
    },
    
    // --- STATUS & INFORMATION COMPONENTS ---
    {
        id: 'timeline-stepper',
        name: 'Timeline / Stepper',
        description: 'A vertical timeline for showing steps, history, or progress.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Timeline - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 p-8">
    <div class="max-w-xl mx-auto">
        <div class="relative">
            <div class="absolute left-4 top-4 bottom-0 w-0.5 bg-gray-300"></div>
            <div class="relative mb-8">
                <div class="absolute left-0 top-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold ring-8 ring-white">1</div>
                <div class="ml-12">
                    <h4 class="font-bold text-gray-800">Account Setup</h4>
                    <p class="text-sm text-gray-600">Create your account and verify your email address.</p>
                </div>
            </div>
            <div class="relative mb-8">
                <div class="absolute left-0 top-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold ring-8 ring-white">2</div>
                <div class="ml-12">
                    <h4 class="font-bold text-gray-800">Profile Details</h4>
                    <p class="text-sm text-gray-600">Fill in your personal and professional information.</p>
                </div>
            </div>
            <div class="relative mb-8">
                <div class="absolute left-0 top-2 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold ring-8 ring-white">3</div>
                <div class="ml-12">
                    <h4 class="font-bold text-gray-500">Subscription</h4>
                    <p class="text-sm text-gray-600">Choose a plan that fits your needs.</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'progress-bar',
        name: 'Multi-step Progress Bar',
        description: 'A progress bar to guide users through a series of steps.',
        code: {
            'html-tailwind': `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Progress Bar - Tailwind</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 flex items-center justify-center h-screen">
    <div class="w-full max-w-md p-4">
        <h2 class="text-lg font-medium text-gray-700 text-center mb-4">Step 2 of 4: Shipping</h2>
        <div class="flex items-center">
            <div class="flex items-center text-blue-600 relative">
                <div class="rounded-full h-8 w-8 py-3 border-2 border-blue-600 bg-blue-600 flex items-center justify-center text-white">✓</div>
                <div class="absolute top-0 -ml-10 text-center mt-12 w-32 text-xs font-medium uppercase text-blue-600">Personal Info</div>
            </div>
            <div class="flex-auto border-t-2 border-blue-600"></div>
            <div class="flex items-center text-white relative">
                <div class="rounded-full h-8 w-8 py-3 border-2 border-blue-600 bg-blue-600 flex items-center justify-center">2</div>
                <div class="absolute top-0 -ml-10 text-center mt-12 w-32 text-xs font-medium uppercase text-blue-600">Shipping</div>
            </div>
            <div class="flex-auto border-t-2 border-gray-300"></div>
            <div class="flex items-center text-gray-500 relative">
                <div class="rounded-full h-8 w-8 py-3 border-2 border-gray-300 flex items-center justify-center">3</div>
                <div class="absolute top-0 -ml-10 text-center mt-12 w-32 text-xs font-medium uppercase text-gray-500">Payment</div>
            </div>
            <div class="flex-auto border-t-2 border-gray-300"></div>
            <div class="flex items-center text-gray-500 relative">
                <div class="rounded-full h-8 w-8 py-3 border-2 border-gray-300 flex items-center justify-center">4</div>
                <div class="absolute top-0 -ml-10 text-center mt-12 w-32 text-xs font-medium uppercase text-gray-500">Confirm</div>
            </div>
        </div>
    </div>
</body>
</html>`
        }
    }
];