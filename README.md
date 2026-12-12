# Osaid Ziad Alhawamdeh — AI Engineer & Trainer

[Visit the portfolio](https://osaidziad04.github.io/)

The home page features applied AI projects, hands-on workshops and recognition. Five case studies live under `projects/`. The site uses semantic HTML, CSS and vanilla JavaScript with no build step or tracking scripts.

## Local preview

Run `python -m http.server 8000` from the repository root and open [localhost](http://localhost:8000/). GitHub Pages publishes from the root of the main branch.

## Editing the site

- Update project summaries in `index.html` and detailed write-ups in `projects/`. Keep filenames stable for incoming links from the GitHub profile.
- The shared styles, scripts, OZ mark, project covers, social preview and three rendered sculptures are in `assets/studio/`.
- Local Inter font subsets are distributed under the SIL Open Font License. See [OFL.txt](assets/studio/OFL.txt).
- The Download CV links point to `assets/cv/Osaid_Ziad_Alhawamdeh_AI_Engineer_CV_2026_Final.pdf`.
- Preserve the exact capitalization of existing photo paths on GitHub Pages.

Check the homepage and all case studies on small and large screens. Test navigation, dark mode, the sculpture controls, image enlargement, the CV download and reduced motion.

## Interactive edition

- Append `?lang=ar` to the home page or any case study to switch to Arabic. Switches and internal links preserve language. Ctrl/Command + K searches the site.
- The local Three.js r160 module loads when you choose Rotate 3D. Use pointer or touch, or focus the canvas and use the arrows and Home. The static artwork stays available without WebGL.
- `assets/v2/lab.js` runs three local demonstrations. Search uses a bilingual concept dictionary and cosine similarity. Regression fits synthetic trips by least squares.
- The handwriting demonstration uses a logistic classifier trained on the scikit-learn copy of [UCI Optical Recognition of Handwritten Digits](https://doi.org/10.24432/C50P49) by E. Alpaydin and C. Kaynak, CC BY 4.0. The weights and ten resized examples in digits.json use a cropped 6×8 grid. Stratified 80/20 split with random state 23, C=4. Canvas drawings stay in memory.
- See the included Devicon and Three.js license files in assets/v2. Some technology symbols are original category illustrations. The artwork and case studies share the same design language.
