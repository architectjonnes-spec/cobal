# **App Name**: Cobalt Cinema

## Core Features:

- Movie/TV Show Fetching: Fetch trending, popular, top-rated, and upcoming movies and TV shows from the TMDB API. API Key: 5a29358c68bb2ecb1bcc2b387dae70f7.
- Duplicate Prevention: Ensure no duplicate movies or TV shows appear across different categories and sliders.
- Home Page Carousels: Display movies and TV shows in horizontally scrolling carousels, Prime Video style, with categories like Trending Now, Top Rated, Popular Movies, Action, Adventure, Comedy, Horror, and TV Shows.
- Details Page: Create dynamic details pages for movies and TV shows with route structure `/movie/:id` and `/tv/:id`, displaying HD poster, backdrop, title, description, genres, release date, runtime, TMDB rating, cast list, trailers, similar movies, and recommended movies.
- Streaming Integration: Embed VidSrc streaming using TMDB ID to play movies and TV shows automatically when the user clicks 'Watch Movie', with URL format `https://vidsrc.to/embed/movie/{tmdb_id}` and `https://vidsrc.to/embed/tv/{tmdb_id}/{season}/{episode}`.
- Genre Filtering & Search: Implement genre filtering and real-time search functionality to query TMDB data.
- AI-Powered Recommendations Tool: Leverage a generative AI to analyze user preferences based on their viewing history. The AI tool decides if any recommendations should be given based on patterns extracted from user interaction data.

## Style Guidelines:

- Primary color: Deep indigo (#4B0082) to convey a sense of sophistication and cinematic depth.
- Background color: Dark slate gray (#37474F), desaturated to 20%, for a classic dark-themed aesthetic.
- Accent color: Electric purple (#BF40BF), analogous to indigo but brighter and more saturated, for interactive elements and highlights.
- Headline font: 'Space Grotesk', a sans-serif with a modern, techy feel.
- Body font: 'Inter', for a clean and readable modern sans-serif style.
- Use minimalist, monochromatic icons for navigation and controls, with a focus on clarity and usability.
- Employ a responsive layout with a focus on horizontal scrolling carousels, inspired by Amazon Prime Video. Ensure content adapts seamlessly to different screen sizes.
- Implement smooth, subtle animations, such as scaling and shadow effects on movie cards upon hover, using Framer Motion.