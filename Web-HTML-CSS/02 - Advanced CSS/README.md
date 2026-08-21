# Advanced CSS

> Holberton · projet #2144 · **Foundations v2.1 - Part 2**  
> https://intranet.hbtn.io/projects/2144

![css meme](assets/1_ce6718f1b55e6c1580c6.jpg)

## Resources

**Read or watch**

- [CSS Reference - A free visual guide to CSS](https://cssreference.io/)
- [Can I use,,, Support tables for HTML5, CSS3, etc](https://caniuse.com/)
- [CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)
- [CSS Properties | HTML Dog](https://htmldog.com/references/css/properties/)
- [Box Sizing](https://css-tricks.com/box-sizing/)
- [CSS Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)
- [CSS specificity calculator](https://codecaptain.io/tools/css-specificity-calculator)
- [Play with CSS selector](https://frontend30.com/css-selectors-cheatsheet/)


## Learning Objectives

At the end of this project, you are expected to be able to [explain to anyone](https://fs.blog/feynman-learning-technique/), __without the help of Google__:

- Selectors, properties, and values
- The difference between block and inline styling
- How to ensure consistency across all browers (CSS reset)
- How to setup CSS variables
- The differences between inline, embeded and external CSS
- How grid systems work (with floats)
- The difference between icons webfonts and SVG icons
- The difference between pseudo-classes and pseudo-elements
- How to make background gradients
- How to animate elements in CSS
- How to transform (2d, 3d) elements
- What vendor prefixes are


## Requirements

### General

- Allowed editors: `vi`, `vim`, `emacs`, `VSCode`, `Atom`
- All your files will be interpreted on Chrome (version 78.x)
- All your files should end with a new line
- All your files should start by a comment describing the task
- A `README.md` file, at the root of the folder of the project, is mandatory
- Your code should be W3C compliant and validate with [W3C-Validator](https://github.com/hs-hq/W3C-Validator)

### Files you need for the project

#### `favicon.jpg`
![favicon.jpg](assets/1_2ba3a0d7878316de5aaa.jpg)

[download favicon.jpg](assets/1_2ba3a0d7878316de5aaa.jpg)


#### `logo-black.png`
![logo-black.png](assets/1_06f32e89f2a82582234e.png)

[download logo-black.png](assets/1_06f32e89f2a82582234e.png)


#### `logo-white.png`
![logo-white.png](assets/1_0fa48a04048a2d050cab.png)

[download logo-white.png](assets/1_0fa48a04048a2d050cab.png)


Store all these under a directory named "images"

Use the following starter HTML file for your project. 

```
<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>Homepage - Techium</title>
    <meta name="description" content="Description of the page less than 150 characters">
    <link rel="icon" type="image/png" href="images/favicon.jpg">
    <link href="https://fonts.googleapis.com/css?family=Open+Sans:400,700|Raleway:700&display=swap" rel="stylesheet">
    <link rel='stylesheet' href='#'>
  </head>
  <body>
    <!-- Header -->
    <header class="header" data-section-theme="dark">
      <div class="container">
        <div class="header-logo">
          <a href="#">
            <img src="images/logo-white.png" alt="Techium logo" width="160" height="40">
          </a>
        </div>
        <nav class="navbar-menu">
          <ul class="nav">
            <li class="nav-item">
              <a href="#" class="nav-link">Home</a>
            </li>
            <li class="nav-item">
              <a href="#services" class="nav-link">Services</a>
            </li>
            <li class="nav-item">
              <a href="#works" class="nav-link">Works</a>
            </li>
            <li class="nav-item">
              <a href="#about" class="nav-link">About</a>
            </li>
            <li class="nav-item">
              <a href="#latest_news" class="nav-link">Latest news</a>
            </li>
            <li class="nav-item">
              <a href="#testimonials" class="nav-link">Testimonials</a>
            </li>
            <li class="nav-item">
              <a href="#contact" class="nav-link">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
    <!-- Main -->
    <main>
      <h1 class="visually-hidden">Homepage</h1>
      <!-- Hero section -->
      <section class="section-hero" data-section-theme="dark">
        <div class="container">
          <div class="section-body">
            <section class="section-inner">
              <h2 class="section-title">We help you build your brand</h2>
              <a href="#" class="button">Get Started</a>
            </section>
          </div>
        </div>
      </section>
      <!-- Services section -->
      <section id="services" class="section">
        <div class="container">
          <header class="section-header">
            <h2 class="section-title">Services</h2>
            <p class="section-tagline">We work with you</p>
          </header>
          <div class="section-body">
            <ul class="row">
              <li class="col-1-3">
                <div class="card-services">
                  <h3 class="card-title"><a href="#">Design & Concept</a></h3>
                </div>
              </li>
              <li class="col-1-3">
                <div class="card-services">
                  <h3 class="card-title"><a href="#">Digital Strategy</a></h3>
                </div>
              </li>
              <li class="col-1-3">
                <div class="card-services">
                  <h3 class="card-title"><a href="#">Content Strategy</a></h3>
                </div>
              </li>
            </ul>
            <ul class="row">
              <li class="col-1-3">
                <div class="card-services">
                  <h3 class="card-title"><a href="#">UX Design</a></h3>
                </div>
              </li>
              <li class="col-1-3">
                <div class="card-services">
                  <h3 class="card-title"><a href="#">Web Development</a></h3>
                </div>
              </li>
              <li class="col-1-3">
                <div class="card-services">
                  <h3 class="card-title"><a href="#">Social Media</a></h3>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <!-- Works section -->
      <section id="works" class="section" data-section-theme="dark">
        <div class="container">
          <header class="section-header">
            <h2 class="section-title">Works</h2>
            <p class="section-tagline">Take a look at our portfolio</p>
          </header>
          <div class="section-body">
            <ul class="row">
              <li class="col-1-3">
                <article class="card-work">
                  <div class="card-outer">
                    <div class="card-image">
                      <img src="images/pic-work-01.jpg" alt="">
                    </div>
                    <div class="card-inner">
                      <h3 class="card-title"><a href="#">Interior Design</a></h3>
                    </div>
                  </div>
                </article>
              </li>
              <li class="col-1-3">
                <article class="card-work">
                  <div class="card-outer">
                    <div class="card-image">
                      <img src="images/pic-work-02.jpg" alt="">
                    </div>
                    <div class="card-inner">
                      <h3 class="card-title"><a href="#">Web Development</a></h3>
                    </div>
                  </div>
                </article>
              </li>
              <li class="col-1-3">
                <article class="card-work">
                  <div class="card-outer">
                    <div class="card-image">
                      <img src="images/pic-work-03.jpg" alt="">
                    </div>
                    <div class="card-inner">
                      <h3 class="card-title"><a href="#">Personal Development</a></h3>
                    </div>
                  </div>
                </article>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <!-- About Us section -->
      <section id="about" class="section">
        <div class="container">
          <header class="section-header">
            <h2 class="section-title">About Us</h2>
            <p class="section-tagline">Everything about us</p>
          </header>
          <div class="section-body">
            <div class="row">
              <div class="col-1-2">
                <img src="images/pic-about-01.jpg" alt="" width="460" height="460">
              </div>
              <div class="col-1-2">
                <h3>Who are we</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, omnis expedita! Eum, praesentium cumque accusantium rem, sit quaerat est nisi ratione, deserunt ducimus quidem iste dicta quibusdam atque maxime cum!</p>
                <h3>Our culture</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, omnis expedita! Eum, praesentium cumque accusantium rem, sit quaerat est nisi ratione, deserunt ducimus quidem iste dicta quibusdam atque maxime cum!</p>
                <h3>How we work</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, omnis expedita! Eum, praesentium cumque accusantium rem, sit quaerat est nisi ratione, deserunt ducimus quidem iste dicta quibusdam atque maxime cum!</p>
              </div>
            </div>
          </div>
          <div class="section-footer">
            <a href="#" class="button">Learn more about us</a>
          </div>
        </div>
      </section>
      <!-- Latest news section -->
      <section id="latest_news" class="section">
        <div class="container">
          <header class="section-header">
            <h2 class="section-title">Latest News</h2>
          </header>
          <div class="section-body">
            <ul class="row">
              <li class="col-1-3">
                <article class="card-blog">
                  <div>
                    <img src="images/pic-article-01.jpg" alt="" width="305" height="305">
                  </div>
                  <p class="card-category">Career</p>
                  <h3><a href="#">Hoc loco tenere se Triarius non potuit.</a></h3>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id Sextilius factum negabat. Quo tandem modo? At eum nihili facit; Quae contraria sunt his, malane?</p>
                  <small>By Kelly D.</small>
                </article>
              </li>
              <li class="col-1-3">
                <article class="card-blog">
                  <div>
                    <img src="images/pic-article-02.jpg" alt="" width="305" height="305">
                  </div>
                  <p class="card-category">Digital Life</p>
                  <h3><a href="#">Ut alios omittam, hunc appello, quem ille unum secutus est.</a></h3>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tum mihi Piso: Quid ergo? Tum ille: Ain tandem? Non autem hoc: igitur ne illud quidem. Sed quod proximum fuit non vidit. Nos commodius agimus. An nisi populari fama?</p>
                  <small>By William A.</small>
                </article>
              </li>
              <li class="col-1-3">
                <article class="card-blog">
                  <div>
                    <img src="images/pic-article-03.jpg" alt="" width="305" height="305">
                  </div>
                  <p class="card-category">Social</p>
                  <h3><a href="#">Bestiarum vero nullum iudicium puto.</a></h3>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non igitur bene. Quid enim est a Chrysippo praetermissum in Stoicis? Pugnant Stoici cum Peripateticis. Prioris generis est docilitas, memoria; Apparet statim, quae sint officia, quae actiones.</p>
                  <small>By Frances J.</small>
                </article>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <!-- Testimonials section -->
      <section id="testimonials" class="section">
        <div class="container">
          <header class="section-header">
            <h2 class="section-title">Testimonials</h2>
            <p class="section-tagline">We are more than a digital company</p>
          </header>
          <div class="section-body">
            <ul class="row">
              <li class="col-1-3">
                <article class="card-testimonial">
                  <img src="images/pic-person-01.jpg" alt="Yuri Y. avatar" width="100" height="100" class="card-avatar">
                  <blockquote class="card-quote">
                    <p>I am completely blown away. Thanks to Techium, we've just launched our 5th website!
                      <cite>Yuri Y.</cite>
                    </p>
                  </blockquote>
                </article>
              </li>
              <li class="col-1-3">
                <article class="card-testimonial">
                  <img src="images/pic-person-02.jpg" alt="Dorrie S. avatar" width="100" height="100" class="card-avatar">
                  <blockquote class="card-quote">
                    <p>Thank you so much for your help. Techium company is awesome!
                      <cite>Dorrie S.</cite>
                    </p>
                  </blockquote>
                </article>
              </li>
              <li class="col-1-3">
                <article class="card-testimonial">
                  <img src="images/pic-person-03.jpg" alt="Sven H. avatar" width="100" height="100" class="card-avatar">
                  <blockquote class="card-quote">
                    <p>I love your system. Definitely worth the investment. I'd be lost without Techium company.
                      <cite>Sven H.</cite>
                    </p>
                  </blockquote>
                </article>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <!-- Contact section -->
      <section id="contact" class="section">
        <div class="container">
          <header class="section-header">
            <h2 class="section-title">Contact</h2>
            <p class="section-tagline">We'd love to hear from you!</p>
          </header>
          <div class="section-body">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id Sextilius factum negabat. Quo tandem modo? At eum nihili facit; Quae contraria sunt his, malane?</p>
          </div>
          <div class="section-footer">
            <a href="#" class="button">Get in touch</a>
          </div>
        </div>
      </section>
			</main>
    <!-- Footer -->
    <footer class="footer" data-section-theme="dark">
      <div  class="container">
        <div class="row">
          <div class="col-1-2">
            <img src="images/logo-white.png" alt="Techium logo" width="160" height="40">
            <address class="footer-address">
              972 Mission St<br>
              San Francisco, CA<br>
              94103
            </address>
          </div>
          <div class="col-1-2">
            <ul class="social nav">
              <li class="social-item nav-item">
                <a href="https://www.facebook.com/HolbertonSchool/" class="social-link">
                  <svg viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="25" height="25">
                    <title>
                      Facebook icon
                    </title>
                    <path d="M23.998 12c0-6.628-5.372-12-11.999-12C5.372 0 0 5.372 0 12c0 5.988 4.388 10.952 10.124 11.852v-8.384H7.078v-3.469h3.046V9.356c0-3.008 1.792-4.669 4.532-4.669 1.313 0 2.686.234 2.686.234v2.953H15.83c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.469h-2.796v8.384c5.736-.9 10.124-5.864 10.124-11.853z"/>
                  </svg>
                </a>
              </li>
              <li class="social-item nav-item">
                <a href="https://twitter.com/holbertonschool" class="social-link">
                  <svg viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="25" height="25">
                    <title>
                      Twitter icon
                    </title>
                    <path d="M23.954 4.569a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.691 8.094 4.066 6.13 1.64 3.161a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.061a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.937 4.937 0 0 0 4.604 3.417 9.868 9.868 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 0 0 2.46-2.548l-.047-.02z"/>
                  </svg>
                </a>
              </li>
              <li class="social-item nav-item">
                <a href="https://www.instagram.com/holbertonschool/" class="social-link">
                  <svg viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="25" height="25">
                    <title>
                      Instagram icon
                    </title>
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913a5.885 5.885 0 0 0 1.384 2.126A5.868 5.868 0 0 0 4.14 23.37c.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558a5.898 5.898 0 0 0 2.126-1.384 5.86 5.86 0 0 0 1.384-2.126c.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913a5.89 5.89 0 0 0-1.384-2.126A5.847 5.847 0 0 0 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.81 3.81 0 0 1-.899 1.382 3.744 3.744 0 0 1-1.38.896c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421a3.716 3.716 0 0 1-1.379-.899 3.644 3.644 0 0 1-.9-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 1 0 0-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 0 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <hr>
        <div class="row">
          <div class="col-1-2">
            <p class="footer-copyright">© 2020 Techium, made with ♥ by students at Holberton School.</p>
          </div>
          <div class="col-1-2">
            <ul class="footer-nav nav">
              <li class="footer-nav-item nav-item">
                <a href="#" class="footer-nav-link">Terms of use</a>
              </li>
              <li class="footer-nav-item nav-item">
                <a href="#" class="footer-nav-link">Privacy Policy</a>
              </li>
              <li class="footer-nav-item nav-item">
                <a href="#" class="footer-nav-link">Cookie Policy</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  </body>
</html>
```

You can save it in a `index.html` file and replace the `<link rel='stylesheet' href='#'>` by the right CSS file.

## End goal of the project

![This is the end goal for the project](assets/1_b9a220ba79af9ede6fc5.png)

Important note: **details are important!** lowercase vs uppercase / wrong letter... be careful!


---

## Tasks

### 0. Let's get some images!

The description of the project contains some inspiration for the final look of the project but we'll have to download some images.

Head to [unsplash](https://unsplash.com/) and download 10 high resolution images that look as close to the final product that you're going to make. You will be using these same high res images for a project on `Responsive Design` in the future. Remember to also include the 3 images (the 2 logos and the favicon) linked in the description of the project.

The images should all be representative of category they belong to. Images in the `work` category should be closely related to `work`.

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `images/pic-about-01.jpg, images/pic-work-01.jpg, images/pic-work-02.jpg, images/pic-work-03.jpg, images/pic-article-01.jpg, images/pic-article-02.jpg, images/pic-article-03.jpg, images/pic-person-01.jpg, images/pic-person-02.jpg, images/pic-person-03.jpg`

**💡 Solution — `images/pic-about-01.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  OD   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  OLmdat 
&e~�2��@A@�Xy�'�]�|�K��,��6Wp�V��N�-��!X��C�Hff�����4;���S��JR��N����T�Y'SS��.c�z�:HA�:���RY{�^����L����)���Gڟ��~j��4˔9�����ɤ�w!.��q�Z��	�S6fiX�7E��N+'�qT�h�˽�����gǽ��z
-�����ڙhpٵ�N�S�`��1���2�G��a��0�0ۙ!Y(E�G��R�T�p.�{ࢾ�1�Œ��/DLU���_��H��q)�/2�@����>B��Y8%7����g# ����h�������앩�Ѭ�o���ӋH=}�Gk{w�+��L^[PmO4 %��΅�r_���rkj9+0�D3:�+HZt���l�3~BS8�K]f�u�r����2F��J�PV��'��ی�%C���.�c�ksX�Y�PA��O��Չi�H��'�)d�kY�X�
��wgE[�8�8�n�S*S�QG�lB���"�H�����	pўμ��%`����<���Pz�F{�U7�Bm�O�n <��u��9F(�>#[=��줆+�eF%�5$��*��WV�4�526ũ�4��Ek�*�Ҋz#q�����{��	�?�'8�(2ny��|&�Oo����}�ciM�&�7�2��	0�|�U�w���/�̍ˣ�Ъ�>�:��聇%�"T+�=�Rt�nA����&)�u�b�nS�bRwU�����v��FY��}�yWå�i,�9�G�o��X���r����o�Mk���ܐ�!D��a+�� !oi�d�;� ��w�q.5� �R�~'������=G� ;�*���`9�ft���l���j�'��胦�m�� 9�������8��-��#5���ҩ��-k˰>�{&�j���6����*-��znކ����8r�����%)-8��Sk,&��'hR�g�ߝ����gi�
Δ���3����[�U6��"�t�v�t(9��q+Kߟ�k`K΀��O����vm��2����~����,�0ע�bS�C���Y��� '���A���|��s/;�Zx�����Ƞex"�E`Hb�P��IV{1�ό�Hw'nA�x�q^����XO���us��j-�N!Z��m�*��'���"����G%:nM�x��Dd���Xt�<�U���D�d�D*B�^�Z	m&���؄�-P3�����V��G��:�4	-2�b
�^���Kb�떿'���`�6��o��Dg>B����Q�O�> ��t w�5m�#yWC��]�K�,E�Z��(U��3[��Ha�ppz��i7Z%�͵؉x?52[���d+}�6��܌t@1�_����"�|��r<��R����(�x����z��������r�4�7O�;Wo��$���s +�����ƧI�ܾmPC]0�������A�x(����Ξϙ�NUۯ� )�~z�:wAЀe�/�~�8k�^IV[�bY�No����,�|��Gq��BR��"Ǡ g/���tގ{�g��{�g��v\ǡ0��',Lwx��e��8ʁ��;���I#�{��3������ٹpq�l+��s^���>a�;_������5fxUqJ�k�A݃R$��^Gx�m��I��]H}��?Eco�L*� ܑ���憆!i�sQ��B8�,�(�t��tn|��Z�'ѻ��S�q��TP�ܘ뼍��60+�7�'wҸ�7��򨡽��7.H⫑r{|K���4xdQ5D��E@�o���}���jMb$�+� �K�d�O��߬��J���}�r~�\��`��xz�t3�Q,�>�4�Y��̸Τ2�t�/���}�r��W�{�9"
^�����L�[��!(qR%�ƅ|x��W��Y��*7)V1�*�����I±�
����V�� ƫy���¼�{�TZ�{4OI�0�ϵ��M�r���ҞhG �Upf�4�.�;ǆ����@�n��ȑ�������B�r�'帗�7��6�����ɯ�6%h���c�-�تʫ AR��1OD�����R&d�Y�.�o�I�]!��*bJ�Y�le��Y���^A=��-���&�}hM�Z�A�`���'(��5���Wܾ��@DE2%STU;���o7'�
�S�A4^9�ڄ{~�.�	M��9���� �๦���u�
�l���39sc�<=���x�A+La�Pº4��UL⡽y�]�d��0#{��F���q�O9ޡ�+Id{�w���u���|�W��>��
Ngy�����ao=�USx��d&_9[����͈��1�@܌ ���3,o�pv���p�C��:�a+�]�p�y��Ӵ���D3=ڱ�wC���D�
8L�3^��6����2)�W9���ꆭ' Nw��rM�:O��es���L-ߴ@*D���/]�3�c�3s�5�B�zҴ(�<���������!�B�F��q�2�3ۙ��^���C�܌�_�^�e8�ʦ������%�T�$��ExX��Լ�빑������y|C������{]��|�9#�?��%��q���E���dp�ῐ^��t� ;�Pg\��Q-Sn�uk_�:�h~=�DV�jHI0�����=�[W6Ա�IB@�NG�6��J}��,Z�r٢�0s�X��1�bm������A>i�W�w����#	��Ҥm0�-�a��!�v9S��T,#}JA���O�sa��3b���n�U�)��և��:�s�����A<�+�=��^��U�1{ÓDa����}�Z"�7��>��y�cJ���R����8�ݑ �������=���t&�ֻ+К �"���X��1��I��*����Q�s�TJ����@��-�T�"s���u�%�����:�IT�i�?��s�z�ㇷ��̀��o-����Vi3I_!D��痾�=�6$���5:�,�����5�p�{�������}�H=�G�/[�3��ޟQH���b�on�֑Q�NT|�R�:�~>4X��6�%q"�?��H�]��'���t9s�݄̉�=�g&���G�Z\c�t� &�ȉ���y{���8��'���ٿ�A��c5�T�e�(AW���zF�qa5J����}K�R
�h�+�&�`t��M�N�(���p���p�VsE�����>�s9M��N�`�>ߟ��xE}njZ,H�"���3-.��M�(k9�J��0S�7����M�EtfS˻�{w������G+6��"��*���G� �yG*��=��;	ɘ�=Ύ��JB÷Y���4g��8 )6�鿯��+\��u�Ԓ� �[�Վ���+�F���i&��Ov�e4C\&��h���u\��ǖ�?�w�M�m��Gt�}3�*&���)�+����)N�����%*ό�1�Fc�^i��=+I��_��A��u��-<�8?vNrmPc*�{�>���<K믚�P��%�+`��d�
~:�,"	���t��w,D�7�sa���o�Tc�W�H�� [-ޙ�{|���"W��Ż��q�B�h:vtk�����VP�-0�_g�:d�|�yԉ-�B��q�&ԟZ���%zx��-2��	�0Rܶ��%ِh��x[t�1n>e�����
��"�V����q��-00�!����$U'��A�)�WWg�h�L��VE\�n�2�05,����=���$J/��{��?�Y�ߕ��[C��~�6af��o�>��\gi(��xxE;���H�f{&U:9�ys=�z��g,ۤR
��a�� �A-I�8�gS�i �=q�ȁ-:R.�o��<>��Ғ�=��ubȡ)���<�K�C�ە�Ec�DqA��7ȑ�������{�Ҋ�y^K��	���O��Z�@\)0�:Ɏi@�@y��5*�`�ZVo��w)�*M���J�`���F�(���C�Ā+��ҥ%J��V��?vp������?���h]���mA����׃&۫�,��A�d��?��(�f����2�.7��KH }�Y���2�Dr�m���1L�891���o��`�hl��������/ڒ����οG���L��iDK{�B��@jV?�M9���Bŋ�%�Z�h�b���$�ij@ۥ.x�$�}2H�Ch�i~�����z_��N"�'�Rk#��:� ��NE�i�k߈/ѥt_0���ы���X��Y���6UR�B:�r\w�<��f��[�,8Ȓ�ɣ� ����232\�KW�ɘA\��n�Ch�s�v�e��>Ԭ��Z%��	�ę(�5z�}Eb@���ł���о�%����?S��-�Y�@	�g��3Uyz��Т-aD��$T6^"b�?��ր���i�X
A�7��<^�oh�8�F������g��Ƣ�"���$�"5el�I`g�c�mZ� ���T>�( �������?�q-�i6�����m��J����=�y.����U�V0�h��.���PtF����.�/�2f��}�c�0i��m#����7��+�'�'9������~W���<دmA��E���
�8��MӔ:y�Bp��*�,$�|�A��$;�{iT#��!22D�����Ȱ۩Ԁu�����-�ھ�7�l�*�%���\��"���0��?�S����&���ߦ�	��4�B˾T�*�oQ(��e�vb͈�eR��qн����A�Nu@ذ���Nɕ�����D�o�����i�W�tj��￹�c�K��t�~ҍ^k֘��P�b���!��⩈�p
$m�l�Dr����0p�� ����_���� �H.���Sk��a�N���nA.���ҭ.��.&o�nq53;I�FG�y�TP��e<�m|�1�wN��a�&��.��0~#ׯT�|�$�;�YN12T�����gù���0RU|�V�7���D>�����
�֫�<(���Zc��`��qf�q\מF�Vsb�]4��g�'�~��RtKܚ����ɤ�z��'22W*��z�e��uD�_�
_��	��C�C3�<��q⚹Q<:�(�;���?Er�)�s��G�M�n�����t�� lk�Gd��4_޳�jе�(��N�Ic�n!g[u8��e�{K�ZI�ʢѧDS�}}�y�CD�PJ_�A��8��.p0�tF�@v��\E�
�]�97W3��n�K��4Ҟ�Lw�Ir7���:�u��qW��<�1�)��Cc��Bm�1J1�{2�5޳RL�@�r~H.ĈwZ�6����[UFzty5zPV�:����q�R��A�>~Y8�u��{�$� �Oq��P�C������5� s�⨱��ui��`�;1��mA�^�|�x>Z/��� ��+�]��v>蹧G��@r��X�7h"AO�Я>�;c4'W�V�;�~���A*�j�Q�w�_��"c9�|[Q�9
Y��jz�IWҘv]�ed݆౰~A�a��W��6�\T�2�8/x���]� �?цI�&h�xMP�4�`ʛ�?|�MҵKN����]�KMd꜄t���0مˏ��|�{?2���y� ��u�8�5`�F��!�h�ʜ_�W��6kH����i�ӌ���3��i���q՗��=�#M���/'�L��\� ��~�D��n�Á��2hNN��Ua�˻�'��T͸CԔ��e�Ia�W��l�ɶϊԺ���d^1�o ���h�#Y�_��X��?��x,c0��6�;ٕ+�Nw��Y(����R'���ےsC�Hl���~��N+�#��=�b��WV1�A!!�f]�at�k����kTYwIvkm/p_�ݿ��<%Y�Ŧ~j�+g��Q9Їg����Rd�з9$$[)��M�+�WǺM�#|�}�iu�
�Ԍ�K�K��)���h����f�w-��s8��V^���tAz46=j�
�m��_F{4��E��X�W�K����$�3�����O� M/F��Y��ҀWw_����v�C} E��	�$y�Y_ad�n��\8�8�E�$�Y�GA�&�R�si�X�pWݔ�ں1'[�h(Wo��-��O:N1��q�yvYֳ�o�mĲ��i������й��Ǉ��7��=�	���k�*�a������Я�.��ultK�%(�\sP�o��'[��:�QU�0��B� ��G,�-m����(#����	É->�Ӡ�S�������@h��r�L����f�kp�{��;��>��kRN�>��&��]��L]��k���UAY��\Z���J����W�󻞘s�E��@���+�	�^d�4���T�����S��R��k�+�1�tIE�Π)�;�S��q��U��Ӥ���i\�}��Ψ�#�y,=ѹ^3�A�1<�#���麕I���R�#,y�ä�49�?�����G���X��(�1PU�=��i�d������;�×�u�1P"��4&�^^�'Ab��鉏A�1i��F��!���и�Ĭ�#�DL��'�28���c��_ז���Z�_��E-�{�"�ϐ���Ovp_~bn�6�������6]\q1��+L��`�?Y��݅������!�1G��!�:��/�Ē�v��LfN�/%&b_��K�k�Jn��Y�v�O��KBl[�:����#��c>�Lc�u����
�s�@�=����,s1@l�/T��ОQ[g2�]��<�qsg��S��A�1[�i|J9��.��[Fk~6{�R��O4+9qX��N%����TK_�?�^�W����1�
�t��O�������8��8��[M�yN`[�=P�Q�h���2�*ӏ���;��.�E���С��;���f2Qp�-��E$�~���#�v��*�l����� D�1�����AŰ�iȯV<��HcGy�Z�[�:I_�0ˑ���j9���/��m{lJ�� q�i�ۋt�g�	��s�J���!��x�%���ߠM'��L�{8�S2����1�05��8.��Z��%EC��1,��Cڢe�M�� �l٩9��p �݋�	X���Y�1^ ��C�D�����W?9+�䠋���x����Ԧ��H/�S��ʹg�/z�iZ��NT��� qЯ�%�=V!b�&F(�����%���E:|��-���{�ċ!��ׇ[��	�a��j�ם»Ɂ�3t�J�^*Y����Q;oR�pq�� Wp���Y���a�5��j���8��7�/[%u^��Lڶ�vi����Nz\�id:�1��P���	�����<=q��d���UoQӴ�IUf� ��S��Z�=�_��*��V��BE�!v\��[�����U���i�G˘嬖e���}��'[ȃ��ǹ��si�{��=�W@��*h��p��:3�Vn�)^#!-Wa�����V��^���%ٞ�O/�vv�L,��ڋ޷�}�z�z�
g�¡���v?K�rcN�ܑ''�􆭂y˴����q�E$Ϻ�_Ҩz���n��^�c�D��m jc���?S]b�fg�Ϙ�!ݼ8ٽ��� d�due�*�׶����m#�2���MHs�6���ڛ��=�!���'E���)H�@�6h?#�\�i�!��F����X�_Y�~� �����`y��k]'�BM/]�/Y���v�g։j��r��%�����\}R� 8�"Dr�$8|�I� ���ͤ��'q�'�I|2��N�Р��<a��}&�=s�ǯ��KeBvIOG=O��&��{J�W��ƀR�4Z<Y � Z��ڨ����ƛ���;Ѕ	8v����c.dS�]HM�,�,S����i�,�޾x� >�}�tߎ\�-_�`㎘!,�q�Z$D�@X��,/�G���H����Щ�b�Z9�v��.D��'���w?��b�p?E�K��H���c��{����]�3���=h�YwA6�;��	Վ���#�MJ$��
�!�*,�Mm�kC�{
'9E�\ή�K�E�Ɔ�a�Y���E�H�2l�븚�K�*�H�=��5@�r�m=۴�/>I���4���C�y��F��s����t��{|1W�y�7O���r��Ag��Qς�S�����z���
�	�0b����*�pf�!%"��1k��ՈA���*�v؞`%�Uʽ)DD{�KKK�}3���q�O�ǁ/�G]ƨ@p���>���m�p\U�Ͼ˯��pPhc��x��� b �� Z�q�������9�+f�M%�����SSh��$Z#t�3 ��`��z�M��K�kb�O<�L�H��t@����j���1��ԟRl��T�h��~�ԥu)��NB�N0�k���+h��|�ܝ
�SS�a@B��{M����ת����'pߦ��>	n2�):_��ܕ"M֓�"�k����g=�V�+��~xm �GK.���g���'�Q�bp�UXG���Ǡ+�^�X�$�8���'"�4�v�P`��@��$ \�Wja�aŏ�-��6�&
HAP�%k����Ѐ��ViIh�e��0�)<"mlO	Ѐ�*X�����6x�C+�0��TP����3��l�#�mcK�x8�k���K�Y�J���ސ�O���,�׳oK�N=-rE�=tYsX����ƈ�V�?���b�g���br �ɓ����U��'�O��0'}M��תdo��	4
�;L�)t�Ө�f7;��T�656�e�ý��9�Kʔ�$=��Z�G:�����No㸵/��������Ao*-(�%σ�������]R�-Z�F+�,������y��]�`�#'F�Ӵ�p�/c=%4lYf���ta巣����<�Ho�s�\9�햊���I�B���V�"�
����V�IAS����R'�@��}��4͂��p��P��o6o�-��2G+���e�4�AMi�m���t�F+���`���ۓ���IBI�aj���*{��"�;�@o�k��(�������b��Z�L\sN�[�����QP\w��εԉ`n�9�E�6}�� "��N��z͇�Y{�T8$�����_풯&�XĞ6hQ(/��?tȯ�قs@�ֈ5&����&Q+"��!�X�����k�E�@ �n�����V��Gr't'�������I�����1�����gY���Y-S�����r���Q:�)3��^G�q��'I%p ��E���S
T��R.�2�{��e\��;$����K[�Q�^	}e,w�}�9�(C�r#R1?I����5�� ȄnN	�c�i)�Fw�T�*єu�GNu=�u�)<��Q���X��(�7e�+��?
 J�J��<�>�K`v��Do6E�`w�ÜL�T*Q�GFjwD�������f��P�W�E�ff׃gAf�#�A�w��8,�����V�}RH�|�©�e���l�'F$�ɔ�6s)	����̋����2\��x��Ϲ��>�Fk��$�f��'V��T8�E��
�ڸ��)|7)��5x��kVݫ���2>\,�Ve���ׇ.�v��
���J�[�pF�1�d1y��ĕZ����*�?�LF��%�{���j���A3VWw�����2�瓎��ö�1/h�!���_��L+��ϩ���{�%��!�����"��f"vLl�f���Sp^pg�\�D�6�gǜ�M���.E���b�&�r��5��R|�L�a���Tv�>��c���6�L7cnfyI[�v^�"�����j� �C�������Vr���)���2�!f�V i�`-�cS_+��n��!������j*��o+��X��&`�U'����&���fUH�h���tO�v\���2	��_��hl�d� ��3%-�L�����\`���s�8�ϙ�:ufv�l7�p\����DП���|�:����Z;7/K�$����OA8?9�A�c∦�:U%\ǚdњ5�b	O�]��q�}H�;�n�����D��(���n)�)� ��� V$Ѥv���
P(�Ř����ȱ�&��7����bzҋ�<^Xm�]��� 5�0�����8���3����-j�m��ʼ�v��ꙪG[�_�[>T�~�n�F�Μ$a=�;�S2M�:*H�U�Jy�fxĢ�D�&��%`�&z�(��+���@3PF�.`��fC�#Z���tG�aB���]��y�Ml��=�Z{�������	��'��;�j"�d!����� *FF����M�6.����y�.�����K�Q0sR��L�� ���N z���߇ִ�������s;R�#�qa��s�2��
�k1{#GA/��-|B�Io�R�!@B�oٱ�f���<���%�����灐� �ڛ���Hm�Ck��bWħ�1Ȥ7e�S����<���hTkv�$+�y�9�{V;�B��G�l�	@��n�V�R�o���{��6�9�I�RKjZ���j�e,6ѪxIٛ��@0��DuZ��L�N�ə��}Jp�˲���=�-B���2hk8b�'L�@@1��y��T�Xa�O�cȸ�?�+x��s����c���Jķ�¥֖^U��7�n4SuuO C������6�����m�����ҸyQ�/˽�,&�Tb}=�L��|f+G> �?������y���:� \,(�U��'�ՙQ��5U\1��ʷAoX�T�@����ѥ��L.�'�W�ha7��	_R��֨�24�ɂ-c�ٽ>�,��?Z'|G�S�\؎
��(�>+�j�H��4�=��A����ZhrD����:%�N���Ls5X�GR�K�X�����SAn��.�m�>�i*LM�0vH�����+����1��GI��:I>w� ����ݶ��P#�2�@Hl��M�t�&6��f$���-1,�Y�,${ͻ��0�C�:�@�F��2����?]1 �z$}�%Jd��Ed�7����ߞᅶ�������m�.��M��c���7Ov�t������G����jT����u̱8��I'_��DV��$;�LR�x�m�(�\�4DTZ��{a��|������������ҥ8��Z��]=����+�I��>�k�<w��5��0�C
$LQ@��>��h��٥h�ڞqG�>"'�������(��\P��+�����$c�u��t��m}x2e�!5�+9�z����5�T�3J��e^�1�uaH�4ק.cjx���ٹ��;����)�$6s�N�H�TxE�Iļ�o��F�G�	�(��p�.��v|��\-3����O���h�,��>᪙G�ǘTD3���A��R~9N����Mb�/� vhbͺ:<F'�JD(�Qɳό�
xYV�d�{�[^����h�஠�)ޠ5��x�������@�[���+��xN	O��J���|	֒����K��d�����^�J���9P�yxS������'���M�[��֖愾�Av�NI.���E���E��U�h8Ncʷ`����0�ҝ#K	M��_#�1�����d^ʉ��Xx��/��^X3�,w�vXOo�X�!���>�]�'����L��Z���(���?�0��V��;3�����X5�ē�n��Jp��h�߭�ى����zRhRO�^�{2�bqa	����O*n�?�w��g^k"�������ĵa�+8 v��T����u�'���j�J\�"f�ײ�'�ZFK�}��k���i�SE�9�zʸ�;@(�kםm���I�	�}��Չ��S�a~�;��Ǩ����D�����1�$�50����~:�����M��t���������%K~�>��j��5^9Yl��òE�¨nC_��5�2�zd����,�z�"��+q���j��)8> �x�<�lP�O�s�x�x ܈�^�b���B�̽W�SQ��q��h�(J	����1D���XM%��b�*qt���|YIX�G}z�詖X$Z��9�[���4��=x���IN�
��}ڢՇ�$^f%$J�:����d3�|[a��N�w�ĮC0�FL�[���w�S�캳�
�2$�����0�	W,�!N�$1R��6����>�����a�C%�J�8�����ZO5�3��a�s�t�j=-#I|h:�!�f��6}��(�x�2;$���iX�*��� �B���Tm0K���D�ev���(N���AỚ�(CU�oD��U����R�kA9~^����}�Ez���agg�l���7�O����Of�4Β��L�Ƃ�	ĿA�l�f|�]�)W�^.���cv��_Fr8�<L?�m�E[!El�������ݹBl��¦S��i�E��䎦c�2$����T����NʪF�J�(��g+��V��B���(�/�i��s�/���W}�n͌���K�Sm=�t��r譝��i� ���2]G��w����;�d��1�����!'�M߁�Sk��P��E�
�s}u��cG/f� OT�f�/���Kǔ؍i�Li���.�氡��i���1D�I�ee�Sx��6��
�R�^䣃(�����d�vgw"?	g	E�Nh���sIg]e�0*,���	f���G�.͐�����|m��?��bu�]3_�)L_O���o��]L��<�b��	����i�k_���h�$	m��L���/4�I���\=�q�V��5��
G�g���+����b"����=�oѽx���֍1�G�M�{K�ԛK!�rU 2�_��t�)v)6���Ļ���]���c;�`��uܺ��J(}�L,�Lg�C6'kD��j�m�	x�d���X� �]u�=Kv:��_'_eV"�ƞ.X.�UKe�c�v���[��s�D����?A�
A=�D��ڻ���l����V��u�Yvv�h^�x�e)9͸�2|:ɑǔ��Gg"�H|��������B�o)W�V������G�l�Ps'
��Yծ~�U�$XL���^�+kr�w�A {'r2��+�����[��t�rqb�+B՟:��s�����{��Sj{_]�����W`��=M.`�'���.C��?�Ry�tz+�,�t؆�H(%s�N����RV>��Vˮ�,̌20���h�qW��t����Jõk�䣕]C�*hSF's%���E���x����,�J~ zt�Q�L�A0Q^���$��\�ؑ��L�����㊖�Vвd���>ܸ-�Ј}v�w���U��*fK3J`�Q� �y�.�z�����d5��h����lpb�|�nq�z&r��Mڻ�����pFu����ñ#xK�C*v �ẗ �+���&F
d���nM���ȷsJ/��M���s}�j���"N���I���	A��i���t���W`�^��@NM��Є�*擵:d��ۀ ����5���x�y{��C܌T!�����sk֔v�^��*��r�y�uiiE.b���]�o�9H���M���׸Z�tڕuLs�`����0 I=�K���?L|0�����[�Z����W+�qəj���EZޠ��"��{UQH�u��*ՇrrJ���'ψ�����q��.O�Q2G���ݐcn�g(��\c���K�2����Ĕͳ�X��,`��x�5X�}k�ˬ��pY^�A���4���-��y%�%eg���������;�������t�:����4LN[%L��!�t��k�$ou���ee��e�#�>Td����f@�:�w���4�[�.�on:x�8H��6�xn� !� З��£j?M6�}��8VG��;������$� pXU����g����4�]�ʮjg�rW�/g`�Ο-�s� Swa'Ł�H����#M���*��^V�\h�r��\�@E`04A�g�ꤛ�!0It\�1e�ioEcM�/-���_9���q��W���$�"����\Uȃ��Үg�H��֘��R�>] �w�(�*U�L�{�����:?���S�=T^�Z��(.>j+ľڪ5��(�@8��-{���$Ā�>J�W�bLT��� } ��8���-D$"�-�f�}y������z������T'�xa�����0����^���q~����Ŏ��4"��U�H�li�,�������Ei��V/)N����x�
��D���H�]燑j���Ԫ��Ҷ����Rk��>e�ɼzL��j䮓�x��4Az�>���P
Ev��t]R��3�y���Pwd��V2��'C��@P8]�(m���XֻZx��opC������h,ްά+>�~�6��~O��]Jڸ��! ~6��z�c��׭'%%M_�C�]�� ��<�p���o�ǃ�'��LPI7t;�����snA�gƎ$9��M�ƥ��$҂�5;ʘ$�� ��W/M%fԛ=gMy&��b���I�ަ.�����M���� G5�T�2:-��=br�8#ť�o�jǜ���[�(��IaJ����U^9px�ȼDF�x~f�ּ��iRj(���
��ƌ�d��Z��U��)������.�(ׄqO8C�څ�y/�R�m-�+�)"�2YTF����J�e�?x��zf����K�s�r�?7��Z|�u� @;�?aH���$�'�@���U�]7��[eWau�5)�+
7�q�����O�HO  ��(�q�l�)��ۿ?L�g���g�8�D�^��u<Y�	k�������P�>.�|�	E�%�>�f��(O��Uj�U6�l�Շ�7B��c��J�Ք�8�JK��3¤6�04"GD�\��PȾ�����9�B���x{j���h ��o}r�5*Nސ��:G��o^�������?�s�|:C��ڿ���ͮ%�AX��GںB�ъH�A28k;o**@�p�|;M�%c(�Z�}_j�������X��y��!�/4ǅ�\;�fo�3?꧊)���9y��`}�Vm�_-~U-t�'nsujsh-�o'�&�3�L�2X���9!^Ė�%	��,��������o�)4Չ�Ѽ�u�ީr�#(�B2L3��,��tm����D0��=K��)�R���� s ���9��ĿxO�L�M��C�;�9�vŨ�7L$+]�x�ց:u=?F(f����Km�LQ�4aL�vǸ+h���Ш�擖{�b8x�-op�y
���(�]G�]�����$Xd���xJ����1iӽ�M��1�����'1�Q��b/s��?ϝ�	�޿��W�-���ACk�t(Y��5�k�Sʖ�57Sf|�^�l�����9 �5�R�n���<��\jE��K�Y�[5�J�92Q����uo��m��y�8������F�ѹ��CD)����F(�S7����b���ʨ�����\6��-�qE�Q	}Rѧ�x�xi��"ءS9%�J�N�������+��2�M��V��A4�rrL֛@��{%R��]ݡ��.`�9�D@�9NIԭ�l����vź�&�"3if5q�[\{^�>Q��Kφ�w�g��c�U��(�����d��.�~3�,|9�q-�XmޫT�@�#&�Gi������X����,�b��+��T��:t�.5`en��"������0M���t�<?�T��_KnY�')j�[�g�W�b�*�X|g��$�d�Gr|�Ǆ�O���9r4�J��f<��Q�%�^��4g��$�ZUK6�-*dW]m"�:2����:��fC���#B�:@^�7|���ʗ�v��c�����R�2Z,��M\��B�X���^�cq1�@�DD� ����SBa�h(�N�XI��d���i��1��5t�{��~��
6�p<�䫎 L�PX��{E  ��T��\L2Uy
�;��X~#��X���=�L�Ւ^����jk���z���^D(�� ��\O�laLQ2�l�0)ِ�,Vk��	�}���<�}�}�	M�\��[��~���l��w݂���8��;1�޳>�H��ӥs��H c�fy X���Mvn5��g�s�(^#_�\�ej�0s��_%H�/_���|H��8���8�ׇ�c���.;�`|+*0��\����څ���2gC�.Ӭ0�$�
������E*���+o�Ej�������.fu�u�0�Y�Y��)y�_j�:��~���q�+o�s=�G�Wlaӽ�r�V߹�� vS~UKU���{�障�7t�Ԧ�.��cxj�w!�n &�n�:�-�F����pmoe;�K.��s�!���Wׅc���B����"��xTR�H�����'�$��4j��85����;�)�4L����%�gt� )�\��J�8�s٨Ƞ@CUl#s�OGPZ�w�B����E��9=F#<GʏL$����:��9��u�趟���%�o;����q��um���4�u�V��ҭ_��&��R	]?NeQ�]v=�]�x�u5��r�e�z��?�~Φ�k0xAP�[��O���O�T��j�J�r~��ks]y"uS�`M�����U�s�ޙA`�׀AOMJܯm��������
l�+[��97	�,��l.��lBios5[�t�Ze�7٥��h JG	�hV6����r���¤�mg$���{P���Z�����Q,��F�6�v!��h�	�8���#��F��-�
�IS�\�Gp��6)�S�!�����֑�<<JO�BJh�����4�n�&P�Nu ��l_R���qZ:���p�
ԡ���Ǐ�M�/Dש�&0��泛�r�O�P~��l^0q��U�:m�`'1�n�A�<8�Q�/�}��r>�
A?}M��y�BՈbDm��cTT�%v�q#��Y�W�p��I�ڏ�(6�ލ����nv��� �=�w�tk��o�% �l�,���Y��m&��.U�����]�q]l<ڷ>����=x?�[�%��HN�s��ja��9J6%�C�r�&�;3�v~Y7k��w=< +ҟ��:17��E�ӰÅT���){��	�Lm'�e�_{t�d��*���>Ix�	!Ln��1��!��K锊���� ���bc��v'̕�kt��.�zLS[8i~Hg���E3�¶.��oU�g�����9G�'��ˢ����zf92��8�~��(\8M-'9I���������s
P�ݏp���4p���A�l跔#_���ݴwi�)~#o�Ԉ�����  ���ri���҄G�1@��WE��ǘ2)oa,Xck��2}��7�X{]��,�Ɍ�Ie�� ƞ?������U���;��A|F{ �k�c��!ZO����Z��h:a�"u����aX��yr&�$2?(���s͗��}�c�75���S���Om��gP�U�˓�C�%�Q��?"܍H�d��[��.U���Pq�O�<!|�g��W@�.D�@�a�+Gt�HB�F3���)A�G��Ys��$�-���nmy����7^޸�3[���61�,/���������A��3|hu��a�bNƯ!	���;��O���	\-8"`ΗFc�f����~������Ͽǂ��
6�A��7A��l-�vV-�AQz	dj8S_�x7E�%��ٹ�;�A6���۰J�,����nVc������U�HD�z!(�'_�g�$l��/�N�����m]t@]c�2dŉ����%�u*��<�S*w�]���S`r�	E�X��#��T!��42ߞ�p�I����N�\Ӯ���Z�C�ɠ�e��Tc�Sʹ��IU��*�pϵm��[�Qf��;��p�����35B�xV��P[��ۯ?�&�\���ru9��D75��� Y��)9�@�<�H��isF�7Iv�)����G�M:�A�Qٗ�q^h�7��Mϯ��3#�ѓƘYaT� Lg�t0���"-�_��yH���~FXG��{G�cLPJI��OL ��c�Ί��"3�n%>�eՅvg�k�N �[�7�d����A� �7?���bc���H�f�C-r��x$�#y;Z��� �Xom`�r���q�ֹ���\�� �o6�ż�F�"��NL���+�R�t�n��L�pf�8ۢ���>N����JE=,��ij�oR��{�_���У7�nz�d�[{^@��ܦ�o:��o�l��P��g�}f�N>�D�R��OC�f,V5�u���5���N7$�q�C��իq2�J! ��]�%�|V�y��7@ρ��i�P(��W��p�d7���"�`!�^TFZM��Yte���f������]Pn�zX/g��o�K�Y�^:��	�w��β��zā�4�`63>�;�D��.Yj�4;��n]�C�;CTf~�!ѝؼ��E8��a�&K�ɏn�/[y܎@:{Rc�ҫ	-+j�9�qю"�,�|�t���.BJ����%!$1���;A��wS�ݫϕ�����T����϶6٠��뚠��eERďz	lv���U�Ro'S����[��Ԛ�]��!��v*<+`���6�ｉ�o!Þ�H��W��ְ��h��8+�@�ܯ̝_kyǃ$s��WwK�/�m�XI�a6�u��\����~�A)�lR@�Ćhs�d\`��"�Sl S,)r3�h^����_�c���UݩP�����;��5��Gw�.�޵��z���q��@q�n4j"9��ɳƂĳlb���1^^Hg����|鴋H�*��0�	�| t���J �r򰆜h��#@=�?I����������{ڋ�2�~+뱬�6�Ȥ��J�0�L2/Opj�PҮ�ڄ7ʥ�'����:c��	�J��4�;s9��s�<�rwB�A��W������wM���|��sԅ�A։�oƳ@S%|z�[�U3pzO���%c�G"i; �>���i����.��S��o��~@[��Bk�<kЙ_���|1L�W�<^|@�I*�"�UNn��o�"P����S�aM��-Їo}���z��U�c`z�����.���`߭:i�H�O!0a�f����Zj%�t�$:��f�D�G�RW���xk0���:t�J\pK��L�;V����#�o3�3u'#� ����);�t�n���HR�\��^�$MB�u�)���1���vw�>� ��^D��e��aL�I�r��gQ��Ti�ĎW9K0a*4��^�6��WzaI���� ����5K����&���y�����U]��Pa<�,�H`���\d����#�Qjߘ}��`��¬\�1�а!��-qGz�5;�̈p��)���69Mj[W�៍j�6v�R�l5U�	/�r��P2#���"�N�����<b��I������hC��c��qK]d���R�~%�x�D��*�����]��m;�8�͋�9T�y���&s9������X�L��$u�v�Xr�q�/�U�Q�S��􍑖�ׄ��f'l�P�Pr���`�����/��ɮ�%U�QH��@�p����w,��~w#g_������ۀ(]~p�����
Q��eI�c�u��q�:�P��\��ȑ����]��Į/��&q���=��+t�_Y�de{��RB�F��%� :xa��J���3d,�6�	[D����xWr����y���;�Ǫsv}|4��E{��L��PWAb!q!�A���>��`�P���ko�W�)}Wh�i�AQ��CP1f�̺�e
�������ri5��ġ�B���%��ș�K���)S�]2n4���^;�H ���b�m��[Q2�,pm"�w�y��k�0O�E(���]!�l��U�q4f�P���dP�?��e�/IDP��L��U+i�mH���$n�CĚ7��Y�D�ah�Z��sZ< ��l�?c0YE��)��U�ie��/�~��4{w7��a0/5ՕcܷN ��m�#��z�_H=A�2P:��a󅄁?&뺼eApl��9�|L��/챼�Y��p�4�n(����/|.Ν@����fw&e`4F�rs~]촮�>=h���}�׸��X��Ї9S)���� �/��72�M�_�I�_*�#@~�3�Y��m�.v��r�9�7����]J������شÛ�}�}�v���ϖT<��L�D��2�Q��|$hǗ��1�8��O
```

**💡 Solution — `images/pic-work-01.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  �   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  X   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  �mdat 
f%z�2��DP AP�t}!�   �i�􌶘�k�|xJ�9T��bbV{� ��ِ`��4��Q�㑰��qaq�`�9\')��d���&���N�Ws4���z�c�o�or�"I7\_K����X��م�$�9<��o�����z�!���TF�T�372uw����'F��V��G)�t�T�V�0Ƃ��Q0�"����C��{�$f{zW�����S�*���`-�k��^�w�������Re�G��{�#_{Nfw/�ϲ��.��Җ)���^���N3@^�{����1����w.�>�{g�  9q ��|�$4��+��i�c}십��;�/�]p�0d��������At茮��b�����,�z��D�N�kDA0�R$�O�K����Z@4ѯq��T�1�2��@'t.�ќb̖��:�i���CS
�ZU3`R�f~|qc=���>@2b����q gI�z�2t��x�>�j�f���ZI�lՁкѫe���������~�ws�+$ݷi'᪖߯�4)�����.C+1���h�Y6:i�L�r.̈́/����:��.��
���8�k���������m�j��q�M��͘�(��7n��i���N�\����/�_s�(�\�Q�{:�p=�@��ש'�Mv�R�~M���G֎F��GZ�����u a�Z1\����e��{�L���Nڮg��Y����6�b|S��Z0�1�;���2���+]:�%X4��޼�!������,Wm+�T U�����x�� >e�'w���є~��"�5�O����+���%b} Kj4�<;�!M��V�E3/�on�Uj ���E`��0jO���ox���S�I��w�J�nU�W�,����v����{�^��mR��} �����P�w�ȴ|�GHy^},���6M��n8��y�����G�s.����^ib��ӜJy;~�3�2�8�{ʐ��=��c��J���.�����R�z�_�C�¦�&�����r)�C��6�>
J��,�]A�,�����[Z������Q��`%��  E�4��e�Z l�a��m�f2����Gğ�ן5M�Jn���Vb\���?G����N�����%/~�2��zFF��q�t�&�H���z$�)�-"@�5|L��������q���T��~賘-�sQ ~E|^����&r�d��cA�6��ު B_�d}�K��O�g�(�1�G��S_�n|�'��x"�E�U�v�dv�Ǖ�Ň�?d,!�ڦw���>YZǳ��|�{�S�⨖}C�e8���r{X����X�Z�}K�T���+�t;�b�J.ғmc��1�s&�c�k&�A0A46R1YA��\:UR��6�zXZ���׈�:Mj�cg����s�Z�tl�q ��gR�<�R+{{�NCt�)$lv��P��|��FX��V$d��ow;����#����MN�8q�EBHM��B�'���J�V�H.5��#�Y��Z?�
���������C�_�f�rĶ�vM�ĵQHc�����iR�hl��d@�����6�����9+��W�L}@41�Kb`+`�(�UZ��wh]�?[��]�ti[������&�ݛ������ۤѦ?��L�����yD����N�>q�Ƈ���{[D����ޑ��2|����in#ɱS�V�:��#����VZ��������P4~��G��]�Y#�R �s$�k�?�h�	R�X��vyb!�����]Ҝ!\tJ�8���<��W���� L�kV��1$�}��ٱB���O����4�h���Q�	�$H� W)8��qw�n�I�t������>��w�Vr��Gta8dJ>=�K{۱i� �?�d�[:t��C�K�2�s�>H�̜�Yŭ�y� ��x��&dM��㱷[1�wO���w�ם�Y����q5���z<tP������E���@o��-���V�{-bT�V��0���H�1)�* ���t:�D?�n۾Yvھ�������AnZ�U=_�Y ��)�4��A�FK����I��=�=UBw2�4���^�/0@ [�p $���q��2Q9��p��dZ���ռv�A���*��\#�ѽD0�5q��>*�K�������J��B���ԗ�"��ٟٞ�E_��pQTU���.cL����ؕ����༵��Q�D屋a:-EηQI�t:O��J����aww�֬a'�����5s�Ǯ���g���*=�?>�бnW�5I��?s�v�-O�IK���0��FI�Y^����s}	�<v��8��#Ѭ�┎�8�=N�Fn�KԔ��Z���S���4 p���Cq���DX��')����pv\�u{���c(](>������hC�i]$��-Ï��eu�OO���sV˖��1Ȳ���Y90[����a>�"�vo�G8	��0v�qߡ���d��HHh	s�S�K�kv��˞Vӡm�?�㝃x�g����s�U������"���zB�i��1����L;~�e3�Lo����1ڈ��&��9� ��5h��L6|휓�gB�pkN�[������7�� �r� �uu$��/x_)i	k���нk\q�q��V��X�g`���>�+�]���z�o�rB�Ê��������[zB�ݨ@-d{V�c�� -�h�S�X�,P%Ѫ���5��0�*rs���t᤟V�������?(�2r�j����d�	7��DSD�s/\#3���O0�bz�Bk���EL���?8�)�
ʶ@�F��Fp#֓��gr��t
���VzR�S�`7�3��Ul7�0�˲���J?���^���ۿ
%�&�ο�鐖�I�pn9��4����_-X�'iIz�{���Ü3Tv�]�NF�s�<�-4��)��2��d��L�U&�+L��;ck��0�C���Fo��ٮ����q4�:]�7���C�	��������=�D��uB��a��|\rb���cI��Q�ÐZ�=v�����}=.R���K.��Ch"���-_z�_��N������0�vx �UX�2�(��nuae��{�'�+�dgd��>���[���Z\��y�!��%��vvN5�ƻ)!�,g�E��`k�U����/�)��ᕦ�\6�mD�+���ߡ��yCJt`�ʞ��ɼcN����a�L9������'��<��O�Ʋ7�o�Lf֠7����Gi����@���\?���n8Z���S� Z��+�%@P֐������b�Rq�qq_ܢ�+�j�ESϛ�by��$Ĩ�[	䠣t CsZ��GLV/L���.!T8��"�&��W�9ؖ��I��I�WVo9�Z
����U@����\܅K��#��T��,w(eRb�q	L��������u�0�A�� i�K,����e����Q؁����*kJ4��|���_ ���G��ϸE��S�tf�[���t@ːv_h!���/^P{�� m>�?�*����v٠�z��P�\�&�g���s�̎��0�0^���RN/W�W>}��t9s��dņ䢛&��o�;��s!�P���MP���l%�g�G�  ~��m��+�$W��3�U5<M����t�Uw��ہ�3S��?.)֒CƵ<���`}��j���X�2�+o�6�����+ 1+jꂿ��̡g]ڊ��u�ʼ�>���W�|e���|����ZK�g<����yql|ȣo\���P�V�B������o�d�մ��\j�1z��]`��ngc�Z,-��Mj9�r�C��?W-�����T|���ЛU�1�{��[Cw�\#(X��pYv���9�8�L>���x0f�t�c��\�,��"��:�D�A�e������,�=��jY�������9����\��#�`�3XUp��&MSn���,��]�/Z�@�`�.Z �}���8i���5-?e�X�S��V��UWeOBY�[G>"�˴�]jMы{dS��C �@���Z��q�R˯�7�ud�N,o;V�¶{c��/����:��aؑ-�Z��Ƒ
�'�>[����\��b������'�'�7##K��V&�>ZR�]+x���G
��-��Rɵ�a3|�;
�fB���nW$���X�x#�gH����)f|��9`dV�M4߰���!RJ��������~>6 �sIN���%^�T]���?<뿱b'���\ξk^T�x ��vm��l�8�EMV{����n��&N(�].T~��9K�`��*[N�h�u3 *.����n�.��I[��:&*�����M$�c���E���Yq���Wj�7D�����n4dR�R@���:�]>����=��t����]���eo��'�t'0��n��˪�~�	��'۶C�l�������v�����,-
]����o� ���u������ҷY�����7̰�n�	~�r݊�� #�"��Ri�&�l���	oU�p6@6���'�^��0܇�=��-�xX�IrBc�(:�wE�ܲ�ywo�6�� 9hD�ӽ3������6��1���q���̔�;��ɣC�-��<:AFO���Fc�Rz����Л�  ��E�@$�k��n:�,����ce�ʣ�X�0�`��\���K�7��?Įл��FC������w�0�S�2��"���w��&]�)D~"o��>^� aP؏ŏ ���oج��ծX����0�	�|x���ߝ}0�۴������$��(�߼�1����3.����E<e߮�����G�}��p1_�:��^w>8=��껡O|{�
w���Ap�σ\ �i��܋�Ԫ��\�Vr��?'�;0\�sR��5�DJ�����_P����4�c�2��Lo����{A�3ZF�H����:����̓��6;..�ޛ���|��\]] 5r�)�C�#�+`�K�Ƶ'�򰒎��t��$���=D~�����#�ؘ<�k3W(�saE#�Fjd������r�~R�P�h���E�y��������(7c���eëu����
k�
� g�§�Di��'�\��Ǭـ�t.
ԇ�ss��c��[�r�֠�����Y��	?�E�P�1<��^��p[d!,x�\��KӖ2��G��)��A ��UKψ�D�I�lN*bm��^�}�TY����ZN��Y������oH�໫�F�J�4��?Ē1��~�ށ ��U����j$R�!w��~��w����+���v+U��o恺�yϬ��9`�ַ�Fܐ��1G�_���~\X��ꡚ鍠�muᜟ7@�R�!��MlHҏ�,��K|S7*c)K���=��F���x��^���0ӣ�(_���l_;YE��bi`  �(Q�`
�e�3Q�)�&qy�Q>^h���
��ee������lw��~A mĢ�`x�!<��+.:�6�R�e R�S���4�E�íg��Hvi�FL�K������ɣ�e�Η�U��Lʅ�b��l�;d^���+��@<�t�f�S�|u(��-t��B.ඇD��:F����Y^����9D�ڎ�y*T�����ڡV&Z�۲���⚠���G 5fl*�m3��Q��r�w}����KD*���,�l�Y�1�
NSZ!����q���((�'+�3fs���d����9�>�Ҥ7�_��g�{���M�wٟ{khO�,��D��1ܐ~����~���0�p[>N:5a���jz&*��3H�Q{����żz-tf�=�:ז��:���^���'�-�����d���*R2�%������ OD�R
���`q�ǭNmW�9��C���Trx#Hwn8����u�����Î>Ȯ@��$:cXu�fl46k�NG��ţj��'D2�L	�8-̴����aj斵��5D��l	�A��3�[D�sެ70BE}wg�S_&��H���CQ�Il�>���Ɇ��`\w� �����p�jU�=c���s�x%|f�A�|<i:Gn*�X껥gJ� -���xa��%�^����D�^B�<�*��TZW,��<�CB��P�sJ
��g���?��Ks�Og|�swi�Dι$���1����?��xU�x.��W�&#U�,*��T�����NT`�azEQ�ș9:yۛG�+@���˼GW`���m�MEʏ>�H�PG4�&r�aʡ�� �%~����)��� ~`�LH�'��k���X'v��W���火XU��U�[՝Di�����06l6�rVO��sC�\��g���u�cж�/��T�#*9�;��g�ψ��m�uv�����9����3�_V�}3�p��m$�|E,�� b��q�.�K^�/�]]F����;�I���2�#L�$�ĩ&5y�#a�!��}�}��2���PgY���c6�\����ao�ic	U��q�_j9��S���r�5!�v;S� E�)����>?�_���#a����jk�^��y��D�.��I����������p�s�g���qj�f����"�Z��;2Ą���Z�f:���s�L;G.f����QE����^9Ŝ���V��]�b�����E�%%{2#��	]�źs��u�~����p�������r�B	qH�ä��}9��SA ��.�Xh_���J٭��v>N��{��EvR���,��B"�ޫ�f6���p��
���e+�]�NL���Q������D��&��P�<(6����~��x|-�������H!�đ�>�m�@5�[���Ty ��^*a�E�>/�9ۗ1��=8���
z�E���+���i�96��eш��M��X���@�0����2��''�6M&�ag[Ż��Y92���N���8��<$+�z~�5t�C��/��me�@B��pAzL@����Q�_�by6��$����w������Q(�ڢ����, t��Ӥ�x^�����P�:���\+�(j��=�L�mν�c�N�qv2���#nTN���T����	������=�i�$s2Wf��4��w�s���T}� ����d	�H:Ye%PU�pB�E���8�2�d���ڽ�����p55@�|Ʒ��T�ܕ�Da����*��h���f�2�[�X᩠�U
_<g����yo@�w�R�X�ԣF�=��P(�KgmN B}!i�kHH���hRXH�d�Eڈ���
������$7�H���B���w�j����h����!��X��Hk��y�������Z'�o9����=Er/^
9�8�<�B�Q�S͂��߯�I�<eL�fC�IS��2�P����ӓ!׹z�8�qӏ.�ɱj9�+�݀�FW��A���`���u�ԟ���ړ�/�l;G�K�G�]~���ǯsf�rWf~@���-������=��d��Y���k��͵`��p� ��d��M�����Ϝ�1q=�\j���&�2G�9ق�`���U�N�5��̩d�S$d���M�X�=���`�[�Xۑ_7��}{�yҢ-��I[;y{�}�l�5޶�wO#-n����������tȂ���v�@��QﾞK��𦗡�֕���� �����\ϳ���5���-P��#���X<WO�S6oV�l��h<4�Ж	�yn��xd]_����J<V��0�<M�H��7Hw�*_X+�0���7�p.w7���mh�eV��F�q��9>�]���C/T!@��f��2
���v���l���d�!#Sz�zH3��&�Ø3` �ǵ�/=��`/��*���SB�NK�ŋ9\n���k��!"���RA���W>����~U-�3�>G�dt���	aY�Z�&�DһZyq%ŋjTS*q��z!�~n�``4�1�_	������[�:��@
�b��2P�"��J���d�j��Y���.ڦy�94ўH5<�R���	YxK��$x�<6�W~�t�c�6�Uu˃;A�����3)OZm�ܢ����A��%7B��-��u�;!/����R���V��<����a{oz-/H��F'xW*��n�}�JdOb���K����-- z�Ӥ�����;���\�H<�j��>ù"��\�^�z�ؿ)@@P�؋�qc\O�+�7iJ����xUG[����ٶ��e!*`$t���*���P�酤�bh)��F7*kO Y�*�Ԕ~��ܢ�ˢ:z~��p	U=eHBe��}�w�.�[m���������#�`W� 3G>��2�2�_�n���sN��~�!?�B�q�D���׊Υ���_\'��ϟF��3/�EA� �J9��±��JL��խ��
�:�m�u����hB�&r����"�(A�J^���DmyH��-�t�dyKO�:��H��Va4(�#G�����l�������SZN"��p	+]����O�S�;vB��8ˌ\W�V)��^s��9K�( ��asฮP��`�oZ˒�|��._�����í�y$�n�%Ζ����ve�9��j�E@8n���c�0�j��@��rkI�Ik�P�ޫe#H�̆�׆S��%\u:�g�7G��ڲ�H�xÀ�i�h��v��0��>BJ'��0ō���(���Vˉ#}�⤘�ՌM�_��$��[�ء�Xp��@ϤJ����@��9���ic*��[��z��G�3?���ED�sm�l�Q ��Ϋ�~�W3�3ع{w1��K�yb~�����E|9�����C?�5b�1�)qD�v�$�A��I�$g�����3�" ̳���(�MngH���SUw�N�B��\��K���$�%ᚄw�-���?�7bRX�B�Ο"�;#����g� ʪ�*>��!O1�+�ײ,�������Z-��h3-���B�-��O�|�5B�^����iY��Ub:_NH *���#�*�݄j]�`����)[-f2��W�3��h��zI�Ki�0��w��SŴЏ:�k>�X�V�Uٮ�.�����'�"���5�2��[H#��ʀ�ڋ����I����İz��E��+o��G��I�[%����v��=�BR�ǐ��tp6c�Y����W��ӅKp��|y�WQ�,���" jon��ZN}zԍq�B3�yG������sª������~�l��B�h<��8�~
pverY��i��E��E7��e����" E�-�J��>w���6�袰S` %�Y�Ilg�����b��������z>�#Q,�����[��l��`d���I�5�"�P4��WTW���Y�w��g���۵�wٕ1<�`=X�BCf�	Ĩ����	)�� "ש�wĒ��?!t��xP�2���K�(q��
J[���1�����2�ӴS���mkL�����#m\�`���Z��O	�Ьr�L�@�)�}�)��|&2V��.B�L���d�Z�Z��5Ϩ�=j�\vl�����odg-�uu灎�b��ʳ��?��0. �5�w����<�����l��k���&��1�J��`�cu϶���G�	Z��f�އ���`מ����;(U��2ʬ;��2S%$R�'�h��p�@W���X�%�����������j���=�[�d��n�I���H����q�����/�uVm+i+���D�/\Ke���i}�Sx6����;~�t`L��8�:���R%g�Hrz�s[���U�p��T��>�G�jڍ��.���"��>�rÄ��� eن{����;��ϖ�g����²"�hY*'t�5(+�"%�����+�sv��_���~���Ҭ��ֺ\Q�Kߵ-R�-���m�0Lἢ��o8������̆7~oW�S�l�:�MVe窧i��9%�<60vmD`�����va�Zb�/b�b��ˏ�ש�r�Ԫ4L�B?��r_`��Cv�`O�R`�i�r�+8��V�c�#�����[:�g��Al�թ� c�`���T��p&��-�f@</��7��R������l>l�x���}*�c�;���3�3��w�V�Y|�i+}"u
��p��4��o��f2�C�Ξ$�]���y43n.UXM<ÏR�T�DO����Otrj��qǢ���~S��2Ɠ��B���$�b���k��T1�r����[�||:���$6֋�`���8O���x\�������J�������r�2R�ĉ�G���I�b5D��(�"c�D��6�F�5�Cc���AV2Og���_?J�k��NR��KV�L�R�&���:�8�|Yף��@ھ��0-��Vdq��ir��v�Uu�q�`�R�Xj?㚐�jip3q�|�,����j�{u�����3~���*������"���+V��F�a�xf1�]���-r�"t{�ԉ�5�F�yF-Coo��j�g(�sv-������kU;�p���<�7*��e^%�;�b�y�ˡ�Iwf 1�0���>�m�|d�a�SN.q�<��/^y�/UVu�b�y�l�o
r��绒!O�3�P��G���KD�VK#*$V��u���(4ﯤJ)�;��i���K�U��52g���ߵ��<L����%����{4�\z<v,.w;WW��NX�>}_� ���
#+�k�z2���j3��k�U��׾�b���ڵ�)�+���<��r� g�s$�=�}1U�����+��7Ĳ   s�dd�Z��{=�N�����ݍ�Yg�Y���<q�z�Ibe��ځ�-qB�jH'#��"Ȱ�_��흻>5��ID{��$SqnI/�yU�1�';��D�t��y��7y��@�E��L �$Zx��£�avF<ؠ��V��y�4I~`l@:�» ����!��{��Ȃ,n��F��M>���s�]	X%۾���S�yy�]��o�\8�W��2� K��ڞk�A������>kJ��Y楶+�uqa��E.�9�ɯ� +���Ј�:�o���[O����/Xb/H�#)�1M'�n� .�n�F���@67�	_⼎�Nl�0<��^��E�՝i�q��$?�$�]q� RD�a5��T�����D@sYl��ǎ�+B��BUڂ�©y�@���K��t��X�����p��l�Ԣ�S�?M��a�@�1t��8I���1���Q��N�Z�{�M��U{�P3n���=]��´*UL��k.���?r�Ĩ� 8�nf�����=�}'��;�;��Hu��ԝEl�|���܈�ȫ,@�,,��]x�D�X�]�P
&ef����U@��?\B�Nʗ|����֡S�C����F��&����H��̼$��Y��bg��̦oy�d-���D��1=#i ˝���iG^p���e���j���D�EN o=N4���G��n��W.��e�ϩ�p]W�R2A���� ��$�&���F��$g6à(G�p���jNc�����dLa�L���N��}��p�n@F���
��k;^�'����@�#=<�mv��|��d�z
!$�̏��2! KY�W���3���,X��J{wP��Rj7�cO	��i�)~��ݎ��?7~���\`Vi��>�o�q�/I����K�nU�q1��s�ؘ�{��%հ�m:���eLP��an����-
4o����f� Z�d��,�"�q�  �t�J�����#�~ՙ������7RfZc\~d���]F���T~�m/�ޓ�8Lv��tj�b��t�Bn��}��z���6b�ee�|m� �R����]~���8�B�ќ86S��pTبHL�G�s#"�Ĺ�2@��
R�#4H�u����ƿ��+����3��;���d~F�Q�ҕ%�p.&���{]����7l�W��N��$ٵ�����r2�{�.�����%bQHKDg����~s�՛��;SĐHyؑ�Ӊ[ׇ��٩�=�����f�ښA�V�ؘ�S!�.K[T#'�z�������O��t�]+r�����/��>�]���^)���f�w�!�%���["I?��{�ϔ��Mcn���Kˀ���g�D�6����t����& �cfm�����N�#�Q�T!H�"��bL�r"�N��Y�������4^�оĂ��굺��϶��5_wz�Zz�@I�5��Ȕ3��l�wB����6��?&x)�@���S[�E)ִU���R����{����Ie���E,NJ� ��s�6��D��k�)1�$z�'����9Z�� �Ӵ�T�7ZYѧ5M4�-�� ���,:T�.������[���I7��Ն?���2���>=	[�L�+ ���7k�䇺�YXu|-��2���؁Jk�Fw�	����L��v�g� R�sΛ�]M�	��<�$�ujB�>�24���h�]o,�{΢ifO4�N�f,�+���}�V�@p.��pM���4K�н�&��;�:~�t\�n�ŲP{�&&�C[��E����!��<c�����0�|t���"I�����U�JLX�e��^���'e~]�C�׃���Lr���x����/(�Y�JL���1��x5|�/�m�8,�����m�`����/J�N<�-�����8J︠*�i?K�)H3I�S顱�÷"R���Ʀe����ڝb�ב�*���zFC1l��l�,F-=��n ^U+34#ނ'�!B/Fk�3��^�R���'abXu�a='sG���ֱ�cb�u������������,���PC�
��u���ӥT����oYr�|��Q AF��� ��S��LX_r����uZFв3��OkC�m��SТ"i/�\�}-0E��e�u�>���4����$E�O��C���B'p,fǙ*T������Ѩc*}��)�H�a K�+�) ��D�u��������o��j��2��0,%v�6{�됹��oG��DMzm��2G;�6�oO��A,1�6�ٝ�梨g��y�i�s��i��2�^�]�}ô  ���R��������</q����$���Ű�<z��SXuN��KI���Aˠj�ߔW �3�,�a�t�|A\%`�VI�ޖ�L�z;�"�c�,0TmA#��T�)8�k�d������%��cy��f����c�`�Յ
�����=*��4���y��@pӕ�e�����IM�8��յ��l��ݢ� �dm��Z��T�l��逌�Ѹ�9�	vR\�H����D�u���"��� B<^�U��zF��R��M��:ӕ���G��GN��CgY���(_!t2kN�9�ڜ靗�vH��jMj1)��}Ð�R�(��Y�-MjlA���uz,��ݨ֪��8c3��I�x� ��;�_JYP�6y�x0���:��\@�q�ݴ�S�3�o@���]GS\�#�e9ʫ�_ ;Gk�[b'���(�j3����𳹕�,s�g���,��M ��4�g(&]*pVưL@�
�� NL ��c��K���&�:{���{���IY�D�w�j]^-�+nTΏO��QB����+���M����"��a��a��i�\ܬ_
���ENG�Ƙ�O���A�x�(Wm/��k��B8�S���&҂Ѻz��(��U{[W��Ư� H`��Q�W&�u���s��|�X��w����������]�a�b��3W5�T�ۻ^k0�9o2����S��e���#����/y�D%ڴt�֠��¢����D���`�h���R)盙��"��\���jp�ˁqU*
�Œrhg���!
a
	�J��\�H%wt0�.N�<����%�T��0�7�+f_�r{7��l��b�����f��ĤB�,~,�6/���	��\��L �Hu��vE��(�PY4�f�E�ܘrP�1�`��=�)�O���L��%A롐�>���0�]��Z�Vy���'e/�*ח��*�g[SLό�XL���#R�e���V|���?mo]~3ӆ�d��.�j췹CK�;%L��X�G(ط�(F��N�W��L0���?�b-���6庑V=/X<<?��F���&C�j��������\����
��.s���^�"x�{n�-���p��c������g[�m�Va�=�ϰTS�3�l��h:���㇨����پ&������t�]$~��N{��U��ZCѲAO�yc��fۊ����ucSC͖��
��9�M8��ʘχ�
����s������50<��p��5#��D)
�S�9)��Z����]���� zk�ѿ&�[�����f����G8�����3
,n׎���	�C{OR�ʖ�����K�N�K�*3lOQ���fR��"���FSl�,ܬE_[��C��JH��U�ƅ�?�f���NI4ɕ��/�g�~7��߱�ݳ�k79e��Pm�V��hG�T��2T�n���&�i܄%�HǠ��W���)L(��c����Vg{����8��d�F=+wQ��������N��Q�<Ap�uD�7�N�l;���g�f���߱N㪬L�wbHw�s��븳������(�B�d3U�6���Cgܻ�K(���fu����iim����w�  ���ۗt��b"Рʽ�ʓ���_�m�J�[{��A@��� �N~���v��CIFf6V��@�w离�T��RR�{�!�<GF7r]uk��]:��k�5�q��t/�B���	V(H�`A�긴��P&D��/���p�m��~�[TL\�]��k鰊@#�¡:2�I4�Kv��=
+� ��ڕ��m�u�����%j���D/R�_j�7W=����uw[���%�N_�5i��X>T��a��픭wO��-�P=��0�*�l����vrB�KI&��Z���^���nْ���f��t�f�{vR�9I�H1 �ҮS)p�Q�-�{ϱ>O?�5g�φ-z)-U��2��8���%8{��~^vQ��)�gQ�xp�[��ޮr�)	-�U��gy(�[�n&�i~�w�-YÊ�����I��ƙ^br�*[��RQf�|h
~�[����X�x�/)I:aUo�w�Yd��G� �!sYg�v����"���<�h�����G�|Z��t����!n�\�2��m8&Z��1���o����Ms��[0c��x&	1=f�9 �[����0�������ʯ���f!�*u�k������P�[x���@� �ץO� �}���� ou�"P��I5��s�[��V��3�>%�x!'�}w�$�*��:�g��ό�!�*������������yt�x���+/�x �6�w�^����wL��'6$�pM-��b�g�l>�j�c���2��	��Oq�φ[�ۺ�} u�&p���Y��p#{��<d����Xҿ�F��2g.��p[x�&�����Q��!~:�?;H	C������_����GXu%s�7�Y��=�r���z��Gf��]\�/qUk�8��x��O��\#���J�=��3)�`o��p�$�6^x#��n�:?���
�]"�����,,�gzkT�n00sU'8�OV��ۨwe��4�!tQ�3c�O�vv�F+�*���13e���Ǿ��4����W���:��NQGQ�����UkArކ{�Њ=&�OX�|���cQQ)�L{��|b��L�%��)���N3��GA����p��a�6f�JR M�>n�4��Pj�O�Ϭy���9���u?�:g����%����� -�8H�	#$��4++�ӠL�0�\�N2cR#�/.��`� 
��6ͣ'�)`	�O�E������H�QIw��8�5k�@"��?��wV�ǭ�u\���J�¡䴹^��Ԧ�+FU���=�}�2�v9+��Ns�<�ڨ/�^_����P����se���HpN��R����8
�RU� w��yb�*�4-�Gm1��[�F��¾4q��S�=%Zj�j*�*Y$���Fe���d�� �&G1�~&��%��+��a���)�IY��|�R���\8������,	l.v��x�i�Fԙ�1��R	��ÌL�TTYn��J�?��`2��l�3�	oh	���C����{X�_�4]�`{�����Ƀ�u�vŐ��e�@�7���ɯ�%
+Y�c�PWR�Ae���
���_�W�]Q8�����X��{'�DGaх�Da����-{
��x`��4!o+��1��KD:s|\�K��>��C˥s�FE3Ľ�-�,�=C�ӓ�=)���mx��<��̡������p�:�x���[�e��� �VJ����v3�em�[�)���1�^���bw�?U��*��ء!/�qN���-���5��2	�q@��������r�Yi&F����!c�w���X�:#7΍��xݽP&�VtFm�,YI���.G&��1�Ysg�!K���/Vi��8�[�������WƆ��r	=���&,��gl�h���,�(xW�9��r�	s�a�\^��
��r A �׷+~�B6ʵ�R�4D$�yhR�T&�JP`��D���B�|UZ�!Mp�Z
N|���]=��$q�h1C���6��l������X�������NF�&=�}{BHz$��5��t�E����|.v��w\�^n�����a��{����	���x�]�I8�)Ȃ����/f47��;BB�P :gu��*|�Q(�!J�9*�MvuS�^i$�gm�����m��P�lpt���Y����^8�;�
�MN�N}��Mn�]�n���)��ҽ���sѕKլ�0��k@.V��?rȧ��v�N���-��_P���䔙��TCf��{z5��*MHq�LO9�(�Ƨ�K����ߋC���ݱ��F�􆦉s�14�M��x8���K+�b������Q������h�t4~|H��d�b=���0�s(%�[e:�q��<��9I3@�ug.!Pϗ��(퀩���5 )���+,[5�-c���J�N{	HRV����>� ��tz4��<o͊S�Β;z�D��'�:�GG���T��:��:�A�b*� �����v]����a~ �o
C]�V�u?B�������/�D�Vi+4'w/�H!q~e[81�V��	L{t�\&�6��)��R��S@Ly��>6�M$�8��)xq�Gk��Ł;-��Z%���5}�p>�P�6�I�WX&��Z��=�����k����X'M��?N���y�s����޾Y�9	��'.J��v�!���x8W������W8�������5��Y\7u��~���)�מ��>��r?���,�]0��&��>�+~n4dm��?�΃	|p��ng�j�}�����7�n�ڙ��m.c���pq��	e˕2�ɝ?E"��&�jرT`b?�ut�����%��tet��z�$ݻO��XK,ԭI�N0�J6C�A�ۊ�6_!W��K�M��;�`uy��o���a��w�T���5�MGșn�N��|��cĢ�{Ryk��R��"P�{�
�nթ���N�Y�ߔ�t�B _x�&����i�.�1\� ��&v��+u�U��^��A�\��to�q �>�ss���^�><k��m[:y�	����7���(��]"sv�g#��7�X���$�}R���.5�[����耠JjB�	���ai��k���m����"
�;a�j�6|��nlP�
q;�:X �5,��y��%����3�{"�b���?a�ɂ��YP�j����^_��H�{W�� ��&��}zv��
r����.F�����5�����Å��R�[��#Is#:c��,r^r������
����U�"	�<��/T�m���7�o���a_3V���TRF �G$k���"; E,����i$Y�'K��� vq�� O����5ҡ)�'��m�z�Ps���8M+��ڍ����HP$�Z)m�z��'�δ�-:HX�i�P�m��k��!�TFf���K=!��cT5�e�7�%�VSQ���05���Ή�|�Yks��%�S˟l"	�Bu\N�Ԅ�F=�d@��+sF���x����P�?��ʔ8xZ�*�Lh'�5�I�<�yk[��r�e9��Kv24G^��=s�m(���$+,[����d�wdV%�m*� 	8�YQ��T���H��}���
�ӳꋩ?8�����kS.%�?G�D�}�L��I람�h���O�͏6m/a3�=K�<��OOJ%�W���'���^V}!7g�g�*�op�����3C'����s!Y�
 �o�)�A`�[��9�kcq�L�v�2@e']M34F?˄�_����f
B&����~���2t��~4N��^"%�zS����*��/A��ˍ.䞢9[����4P�B��Bf
�P;;�gXu��_�wv6��,��Sw�Đ�J���!y�2!i�\�aPD��aS���d+WT�Ee@��-�:8��I��i߼R\:{���iD{�\Fn��{=�����9�1�<L���Ӗ���*N�ЮL9�nP6�y���5��.E�<*�A!?N��
���{6߼.��C�#[�BbѝbF�b�*�uL�J��j�JY�޿�k��g-��Fϼ�'�~C+��u��ii�CJv����\��	��#�20b��>	� ,r����[�!��|'�$!�$zJ�t�H
(��W�'��2�@�5��[�g�A�|��������i�#����m�Wя�x�ȋ��d}6\z�M[��K�a���WN48�_yX|��ު]jKb��}���@R�5�s��H����XH�9�t�U$J�#I`��%��J���� ���c�'^3�ݦזE7���,0踐ݸ�)54X.�! ��\��U�#7��/�6����IZ?{��Ԏ�<ӏ��t%4�)��1��-�@ɵ�#��<�������.�h˨eLi����H�І���Ie��^Ҩ�����;U���'�
M�!�E��V�趌�Vzrh��X/�2 *������#V��+��Ty��ΣQ�~�eh��m;kO�Y6$�,����<���_s��%>45	�̠��|/o�^��e�����1�$��f?�bM��N
��^�|-{�$DYgOf�G�_.iʻv���s��jj������@8����~���XC���m��^区h�*�"�ɱx	Q�(>7�;.��B(%�ÉƍZ2Y��'����<;hN���$X~_Η������iؼ����>�O�?���F�nD��x4Y+���U������t.1�g�d�Ӡ8��c�	�5M�c<0�ĝƥW�]��u���=&}�G�cD��;�"�������B��]��n܇'��������[nj�K)�<QR-sNt�O Ÿ�|(���4�B-;��Yl�̏sY���,�|��Ձ ��>I�)%�O����~W��;��e7s��3���,��UpDU �T�/����`n�m��c{|}�'}S ��52	nV�+ʋSL(g����"Pc�G�1��Y!N�}b�=i�>�6��S����A�h��v	v�;���-�|�b���U-㠷#}Ԁ;�Ru���v���Wn!� ]C����jz͆��!\�����3�x���~=�̫�{^r�s��ӌ�������m
�'��pw�c��.�$�ū�y��"DN�C���-��Ăhx	"���L��j��&�i�+�cF� �4p6��1�S���s�\�,�����Sh�KbH�Q���D|�N�J�3�);:2���CS��ks�C�7��Ee���<�q=���%ֈ�]��.���f�?���F���k�l�G$����:un�b0��c�U�;>x ����'�?q�M���'"������w��G�]��p�<P�jp`�༂���10�g��֡6��jF�P>0d�B ���y��I���]Dvv>����v�f����1>
�t{�N�nq��{� rV.W��V&�{�*�o�7���Շ�Q0>)�!��!|�f1�y� 6�s���k���T�:��N��~DO	���P��5��r��{�-U^�)-"���52%/�C$o�y�ڸ���ڢ'8�_��Ό�pxMHZ�*2�,���W�ǆ~.�5�d�75�)������vZ2��F�rv3S��a��~��,��r2i����s �Z�[��RN�r����X�@oX~}Z�0Ěһ�´��**�tP``h\�M]�(�y�]ޒ�f{Q1�������O��x"���&R������6�5��y���ȽE$d��L���D�'u��}���C�bV�	�զw��g����&4��	��>)Ň?U������	)FL�(B�X���T����3��Z0tK4��@Fw�$�p���2:�	:E�J�P��C��P��$��s���X�����צ�R� ��+UA���$g�/����>3ߦ�^���J����iX�p4�W�?�d�9�.��v�������T0b�)��s���顩J�u���q>��f���h1h^W�c���8�݉� J�GH��l�L��O�GOidU���oa6
���<�,2�����3�&.�X����fi'��y���d#�sp�j����u���Gi��B�N��o=���_���,׍*s~�h��*)�3�Ļ���Gu�ch����:l!=���K+��_��՛hw���@���I�������<�J3Ej�f���-ǵ9;I5�#4q{W1�zU�\�$���!�o�
J���v��K֌ʔ�ؖN�{wJ�|[���~A�p�]ɍAW�����6�� _��H�PyXɲ�\��:�)h����+��J2hKs�?	�Eʨ~>���qu3QC��5g(�SHv�V!O\��P�Ql��r�D�-����g�=��$`P�a<�Y�/!��Zb߲�����xt�u��py�,��z��ǅ~g���i���^���9��}���7���3�0�L���e5B�G��.�#�4�#R%A�Ya�n�|�<c@�~�謔�Y�5])Q�3�����Ok�{�����Q����B��g<J��6(UˎQ���f�H�moB��E9�-��ե_��H��Y��U]���@�����3�P�GM�scgJ�x���������^��?�w���va����a�
����HS�.��o�xp�z��0S[��x;�!���'��Qi��Sd�:�Ɂ���"j�m0��8�����/�q���=�Y��i�S�9M!Ya��Eq��o���3��zsw}ZRN�WiM<vu�5���/C�fP_�C���qI&��>����g� kRr-1���vg�N '2I܅o��g�H��}����� �-b��?'�p9MK9����8*N�%��P���S<�̱G.��6$>����s@{���(xnkҨ��^�H��Sї�=��4��-u�k��A��/M��N��������#�G��>�A�kV����_K��@��0��r�X�ҿ's���?a��z�@��Ka���aCWd-��`*�Hu�l�[O^]H������W�wt�R!0�[��%�~H��,K�i���e.�L�[UTnQ��B(�4�O��0�U��з�$Z[�{w���k�&z�\S�\�@{�=�w�E4�O����cX�{�Mi&-��dXU�{�_�o�Y�z��I4�ްsb�����ʩK�
;�$SEH�kJ�.@�Ќ�/Ԯ���?E^}�M�i��Vߐ�Nn�����Kb�L�*�	k�"I(��֐]{��'����;p\�ڡ�!{����ǣ󌊗G�!��d�1}���]N�.k㱟bp�ȡR���xl�-	{�]4���m��=��YH����&GkV�6���=1���2gݚ�/�HZ`n���?�f���^ΫX����f*���A�#����Q�WK�
�Į<�@+���9`��ɋ�}N�S��z���\�z\`[�$$S�7����9䢥���.ȼ��p���]?�ρ�x��J����- _C#�?��W� ��џys��O3����uh�RJ�5�ݹ��5�C�t""$M��> y�Ǻ`�`�g��(��f�V(G��P̜$u�L]�֥g)Կ=X���Q�X�T�b�����z�]����鋊���e�>�� �>N
L��I�Q<��*����(nl�s:R/<���܆p��}�v���W�7�����频mGA�T{#GF��O��9޾��7a"�����ٕ��"�@-��録}#��4�N���K� �2t����0��@�;�n���i���~�h��kI����r�N����U��b0#X8�q	� V/�Ǧb.o#�)��Hq�RP'��>��wC!�E��\��υ]���}�)/K<��b��>Զ)��+<ƥ��Ҥ63���Uبb�%6�;��%�S�j��!�y�H��}�<�6%�GP�g���F�R���n�?Q&֏��)��<���/taR�-'y�JJ �K���՛&Av,�W���W�3�k���drt:1yB\���/���=�XѷH�L�oy��~2��U�>"������wt5�9ή}D;}�O��;�&Xy�	�;e-��(�1S��ڇ2�h8)�#؀Y=w��w���~[���+8)d�P@ �������=|C^J�����)���Y¨BT��"�w6 ��t���e�^�iP*��2�
�Z�i.MON�!J/�CC�n�1u�#�N��;kȯU�5���Ba�)�q�}R��`i吴�e��jA��+��9�яe�ms
�:�J�U���>�D�^K��x���E����4�izY1��� ����p��d2���.,���}�s'�����"���(��&U����t�G��?����x	ՠ��"�f����|�����<<9�>�)=|	���Z�@�qN�X���q�e)��E7�G�*�V� 6�a1����y/��ۺ����&�:-�,7�&1���OR��e�����&n|����� ��4i���t�݂R7ߧ��-�c�)J�\�;�:�|cȑ��W�>T������T�^�[<�WJ��9G�]08S7K���1�x�3YW{�mb��qX��c:U������i(әZw�T��� Kы�+����3r<]���[����m�b�{��?G`�j=�{Jӕ�&b��US��qv�U��R���e�U��,z�i��&��T��-��F��X�1�A���є�����r��@HLsd�7XrJ�_)Ē���J^ԙ��0��d]�}I��|�|ޝ:�M���<ߴ`�~���u��d���IW
D�ݱ0��N&!�fI
\A튬!���2�)�*�
Ŗ�?"MJO�5��Ns���O�[����3X:2��C��<ca�B]����wU�
�m��gZԚ��q�d�$������t6������%��VXl���&VJ\&j��p�2o�/J����e�Y�����m���y�*����V�����v@�����,5��}D����9CP*�/3��
�<j(��St�N���X"��%lg��u��=�ݯ�ąTVn�� ��b�2���M��$[4��� ����g�-�яO�f�ch�&���d.���#��M+�ie��ݶ{��Ǣ���)M+i#'�V���L�v
���rg^W�u�¨�_�x=��r������v��HK�CT�k��+�����}��	:z�F9��̡uF��Y��Q��\�g*�!��<0���x �ʫ�C_�*I�wf�&`�������T���g;T�B��,zMف���O���^�d��;�>����(߯���B��e�4�}i�Z�d�`r���.;d,=���Xz�}����mV��V	Px�p�=8�|?A~!�ұ�}�n���K���u^R�AƟ��%7�㘉r� v��������2
��8��N�,x<�N�4ƥ��X�I�e�Z�ae���!r�<�;���"��Љ���A���h\�W��e`�C֭��}Ze��N+o ����ݐ�}j����&��+y%bu����K�0g�����l�O9q,|�K�E%/�`���<
�[b�riOUY4n;IԬ�Ne��>�?+�� �&9�o���pĝ�1�~��ؚ��C.zv����m�L��2&�eM=�c�IDl�d.,�aų����.,Uˮ{8%���\Bg?��;�~mL�K����b8j��ǲ��=�|�^�hkk搏%$�u��;oЪf�\���#xǨ�Cq��Z�p�D���SK�s
��#��V�D�`�n��cAlB���F�����L�R s���QN����=�& �.Q�[Jn����O�H���e�H��� ����~q�>�0�����⃱�*9��$ŉ��O�,���B$�{'k�x��3��`�@`��*q��E+-v'-K��������h��$7(n��>��>xɀ�/&2�\d�R��w����E�]2�QG�Zm��{��1�(v������x�C�sn+�W��칃qa܀�V�;n>�-li[G��cPlor���6h������&5�uҥ�^W�Q���g�0��j*�F���bL$o��e��!�e6��d�:v��o�3;�g?�y̓�5zA�.�P~-i�l(RB��V�����5��A�.|n�^�RUB~$A�	�������H��F�kToSNIs#��-QDr*�"��$�����4���XEy�>pzx�������bWD�[qbՄ��5�|��^nê�V����OK�Pb}�� �;+Ur�0�uk��aK+��Zȁˏ�p�6������oE���7$R�1�D�`�D���x�>'}�����j����Z��/��e��w�κ��=�ƞl�%4��<D��.J#$��e�`{]�� �YJ�6)Ѵ��U)��@-]0�v� ����NV�� �U�f�R�9��n�X9̅�I��ȞS��������#&샟BL1I; {r�k{m�[���ѱ2��W�0�rZ��~(OLܝ)O!T�r��Dn�Ѷ���+��Kstb%�v��>���"5K�{ɂL�KL<��5x�E�^��Ze�j°g~&�b�n��>�Mc2X����V�;<�@0�__��"ҽ�B�+B��I��N�d�OJYX%��Q6����� ����"�n�t����9.{��U�b#-'%+�qC��+�%�wo�U����+\(�)Si�����܄+�p���ѳH܅aR"�EOM|C:��U[�?K#G� ��ߏt��6n���_W�Jp�y��wR�J|V�p u��׉P�->ĳIgd�C9f/f���	�$�,RV��J�o5p��ns�#�I��Z#���E���B
��V��;�U�D&0��x���Xt�Ѳ�x쎒��zGr�b?��Z��I�M/Ц!քc��O9��tsNo�]Up�Vk~G2�F�SZKfdB ��Q�7y~W9������
�u��Ė��͏�x���;�*��oO�"�W�Ixy|��Z�IMJ�k�^P`R�>����!�Kn�U 9D�yt  Rw���@W�̄7�I%ut���l
��TL.o�Ͼ����'����Pu"���wk�W�qd]!��n�y�1����N�fjo�6CG[�!H��e�8:��@�I}) �_���Vz�'�[�E}ڨ��;�hZ�-���G��6���QQ�I�~/��X�3 �ՒL�S8��ev��7�s>�^\�*ڴ��خM�Q�zDxm>�H�z�������èCaմtV5[X?�B�	줧sR[�o�Z���lYR�����;��F���@�e>=��� �{�
!�_5>q�z��u{s���{�1�� FY�������m�Os�Jl=>�lzF}���~h�����k�-{����X�D��U�1X[���|�㶵���hV���4�m{�F��NKą�~g�ө���)���ډ�Q?�7���*���iW��?��������"�7}ǣ"��&9+o�K\�	���0���ca�`_6]�G�'�;���r2��8I+�Us�,G0c���9B6�Vi�>ЭO�g��yR������a�z
�|r��$���T%m�gU��4���&S
�8�vV�8��9C��4�=b�m�y#��`��ھ��k�I'�㋃g	}.z�@��Z�C�C��Q3e��j�2y-�)j���neʢ� �6t������Y�Z��ϒ�ԤCN�ؒ��O7�� ��(��;z�?�$'�A���~��f3qcV�q��i�@����]�N�}�-�V���6UA�AԤtđ	�����S]c��a���b�_ oe�H� �����KF O�e�db�<�D  `u�Q��O���-S�����dd�T�^>�@�˥<3So6B���h�k���,���i�t*�M˛�(pI�~=?�K���{�Έ�8��r�#���
�̾��1P�jpJ�3P���Y�GaN�m0�q��{�Έ��$�n��	�!�tA���9��O͛Ck�W��b;
ʹ��������K�]�Yv�=!V��T4�λ�so=�c�O������4�zA��O��a����ZDǯ��(9�?Rs���nY�Ɂ$�ـ��Hp��<L����j�N_�0DK�����Ɣ^Vb�^�)�'M�}h���R��3X�E��/�RC�I@��	��u0؆}���m8�f�c� �p������pѓ���>o�W=�ӁQ#!�����?6��Q�z!t9�P�XG��-����c!?^��H=���&��(�T辵菄����B�'F�v�Ǐufc7���)$���]���]��-[:���ܿ�Xu��MElU��t�F�$a�����m�j�#2��ػ�J{�u�����s/���VR�����:����Q�0���:&�ʱ��@�$XI�~�/�����Y�ܲ�&X��vCX�p(ժ@���"e����q\'N$��<F�;�=�_>��C�T=�p��T�O[Bw���Y2<8\%�i���'&�V`�$+D��Ǜ��1	��Z�c�SJ!�4�X���~u�'�����I���H�J�h �4�l�f�a+i�cr�FSZ_�cg����,��ƣ���f�<G�+�4sx�����,��Ga���>š����?��m���&�(��f�ݜx�i�<��}��R5��SU�˪[��!�r �&���� ��P
jF\���b6s��/WC �s�.s�I��f�����C��j�90Y����l����ai��Bp����|���?�;z�]ks+hGg_�����.&�r/?r\t���o�pٰ������xA2RZ;���ؼ=W��7���ٮW9ǘ���25M�_��l\'�I1��й;���NdZa�$h���̌Ҿ�z"�а��%gk'X8��Rs�&����jӧ�kq���V7!?,�OX-uZ��Vۘ�j�eZ���5a�,ur^�n�[1õ��"y�9�)� �ۗ��TNUg�w L��x���Ȋ���	>8v"3qҳ�u��-�6CK�-R� B���;D�Wũ�]-2�#S��7}���!��I~�ů�o�	�:�����|�U�PtI{�]��c�B�d�YG�+�R��,g�98�KXg)_�jcD�����}U��wd�g������t�ŏ,�Y���yZo�"���n��gݞ�_[�d�Ÿ"�Ms? �S{Uyw�9�����zi��"��k��&LE�ୡ'�Rl[ݻ�R���"���[\�=���-�h��c��R�a�����G@겎g�rn��dxK0�
��6�li�[l�CZ�3&v�AlYV�\�B�[th�-e���=.�!�$��(����h�0Ł��Ȭ���ID&�%���$YyB�J������f�$��4j��@L{�,���0|g/wM����l���fDm�gr����5W��{�H�{e$$��^��d�x��g1�q`���}�R�}�d>ѫ��NL̬-U�}-]y0���Ws�[��m�$IA��#�o{e���W��,(�a��M�!��V����L��KFY���y�O�f�|��>�`�U���Ŝ%�(�,�&����0�!�J���m�����v���yގ"A��ߪ��槓���'��q�2�cw�QTQF(5�����5�ԅ�a�����q$��F5��CMֵ=@��-���򛌵���y��b�a�L��\7�35�=���DD[�g�c�'���zǃ�Z�ͻ�Z1Î���,��H,'�*�S��-�Z�ek�҇���!��}����3���]�A�N����:OZ.Ĉ�tC�|X���A�?���i�"�3�4�l����6pX%�����${!8w)ܯ����]Ꝋ���dO�<����uؑ�Dx���A��+/���Z���qJ���V��ϑ��w��u(�2݋r�9�����#Ϥ�/��S�.�?��8���,&�-���ʭ ǣ��Y%	r�՘\<��~���f��B�nf�P�W���)1�}W]�K��$�����ݽ�.;p���fQg~��Y�y/gGHJ��d�ƌ�!��S�Pi��<��>��v�YI�;K%�I+�w����/�fW5TR��{�������Z��������E���AYw}������p��J�L�3>]-�'HS%4��w 6�Nl߆p<��m�A�5���>�D��wS���F�[J(o%܋ClK$y�Sŝ���&���|l�whOY2��+�V��\��v�m/{�i$p�8�������+Ok��(=���-�վ�X�J��3F$�=���ɰTU�S�!hl�n<s)1(��[±|������I|�L����JYFLӋ�m�<��Z���vI��0>L���/RTq�D
�y �+�+WkH�ptfٿ��w�Y~�Ӽ9���-ͩ��&�������\5kj	��Z)L�]��^�>9#)�=S@Y��b��V�Y�G��[�nNQ4	���S%��y�.j�����9�k�ra��;�M��3��� #�{` �V��h�I�;���)r�/�������]��S�VTܤ��=��W6�������by�|�n�3o&G�`L�}@�ޯ:�ڠʍ�Cø̸./<�a��e6<�d�3�n�c;ۜ��UD�tGn66�=ny 4�H-m��I6{71�?�'ڠ��I].�>��ڧ��#�j�B"����H�O_�f�<�L|�҄��{�T���R�o�]���\�7 L ;�-�2�9j���b�f�t�-,�'�!H�?b��>Y�T��.Vt�"�-���%�U�5>h��|넱N%w��?�X3?8����Fx������ko�l�DK��Xk'@��͂���/u�O˹�]t�	T�>��[?��� �4a�Q9\1eS�T�"h j��^><ߡBD����|�fwC��\�	Yi�����j��Y�����	��2^f"/�I��_O�Y�Y�i��P>)����"ϔ�)����q�^ًQ��ԡcqP!(�S�xe�i�?��Y��v}���3�]��a$p;abd �\���&���I'�?L��8EF��Z�Ռ�6�Ő_R��K�0=��c-]�2`����̝E�^
j5Oy���8�������Xu��x��o0�e�퉌�D�!�.�2ۘ����-��؈{�y ���gT�4��JVO�#
`�g�l
�N�,Y\������f�M�O 
9h_�`7�*�s[c���gPI	1G�Zv����S�1��2���q���g���vۺ&�>S�_��+�}~�O�O��fp�;��un��M՜p{T:whg�%�QrK�+|������o�س�IC�52��K
�RwH;/u�����>�I��8'��m��9qܻX�x�cpa6S�h_�?@�@�	���Y&G�JB[�b�6s���	N�<p��Y���������>؂�^�9ޠ�y���
^ü=v�4+z�<�m����t���g��ϛ���𫣛���Jnu4��hp� 6��7K��;$b��lh���P!Ur�A�@�;�2A0_i2=�A��/)*0�26/�I�8�]JjT8�����Gs\�?%p���Y���1����H���)DD6,p�M�5�gP@��RnS��V�O^!����L�\+� & G�5]eoFI� 77ϵ�i�C�_�~��'-r�X��_�b��G15ގ�y��t8��ŧf�6UN3�;���@T�3b��"Mr���^�,���\�ph$ ՟��Ǽ]�nI����c�@��=K��eҕ�s�Te�).�J�$w��]�r�u�%��C(b� U�#H�0v��)C����h^&�
[n�e��l����2����q��o��֛�THdw:)7?��g�s�LI�y�[q���e��k<L���)�[ו��������O��7�/C'`��P�Έ@�@��G��rYH	���?�g?S� f�{�k<q�Z�n���/Ck��3q4�n��ɵ\hj����Z#	m/�^�7F�_K��%ݰ*�"[�md/%Ԛo�i�J���8�m�32�L�G� ��:p�,�1V��L�VA��dG�Y(S1V�t�KvT/k�B� �
I�}�&U�N]!xQ@\n���'��n��xH��Nu<L���jq6� ��0�lKU�`��2�F}3
2q��UT�#����Ey� mڛ)Aig]L7G�D�ZE���ٙZ�+��86��V��"�4`�C,����"Y�m<��֭������<��F�"5
Om�]�@�z�-�a�P?$���bu��]�>�̲[w$,�;����|H��'�<�/�� �㫎��uG����z�	��ܸ��	j�?�Sg����Vb@,���i��%�s7?�?'��	�w��r�V�f����)�OZ�5��>o{������}�6=H{�(X�}��Zl>�#�zPXV�Jɽ�5��Y��v����������F����b�J�E���M����/�J��ş{0�K ��?�D��G@)s��H��ӻ�~���>~�����G��@3�Q�!,��0�X�e�r~��3���3b�׎M��=����k4��i�DR����M��W�ӗ��;�;>/A����F闩�s�di�N5�*�*v��A`�7Rl�����*)��x�5����b�p:^6���f�/��Vjj��ե�G��lh�E���lT�>�Y�
Z2�x���{��+⌡2��ml���a�Ie�d���ז���Um07F{.�F�=��e�BT��!0f~42�ա6��}1�z��7������Q�⼭�M^�$���b0���-CC�>
gr�6M��i������!�S)G��9q��\�%Y��p��옵��c ^������/6�_/��OqnP9蛆�b�X=J�Asw-T��ȝ\��/F�M����	d7ɏM�TQ��G��Y*��Ng��Z+�Y�!6V��NX|�V:$|�Y۰d��\�
���,���R}�t#��W��}��r��.�ˁ�}�M��0� ����Ie�fv�$�����EG�\�=�k�Mw�ނ�|���QyP�W�;�E4o�v�_��b�֝+Bb����I[�^����L&˨���[HѼ���E�c�����;�F|�#D��!i?�'8�[�h4%�#fd
^|K��Y��x0X
Z���S�pvܸ�0�Zd����Q	��ZaP|�E�y��̺�0�[�Z)Ȑ ��z�h�۲| Aw�}����<+N��*�-�$����Wc�v�Huķ�֙��u:��=�x��׺K��`p8A����[hٸ�9�C���徃�O�ug�`��j��q�W�ȡ��~ �A)�W��ʞ��+v#c=�n�K�ks&ֳ���)��w�P���ֲP����!.'�E��=�����	��"6�Э�Z-+��п�SL�?Q��
y�����Zd��ׇ/\�ߌ�2t�~�
�{3�!���>C�B��ܫk�;������t���ꔝ�
���{��gG��Ս��s�exl)]���v�8��j=S���Lm����t�3�H��{�St������4Z+/����$� �R�$	i^�����b\j3,��,�ױ^KEǉPk�@Pi��#��)�f����F.�W���l�QZ�(		�ߞ�d�� �2�6>�Jx�թKg1Ȃ��j�e/<�*�(9�Eʚ�l�o
��ilU�5�쬄Q	OS�u0���m�*���\�[F6x�&���`�&�a�Z;��)l��<�t����S�n�,�@����#�Q��S��rj&0��a�U�/����0�Nv��A���[1P�aVgs`�K�}YDli�N�� ���jbd�G&]i�*sdV�L�ANk����H5�0l�����H���D�P�KF�5�N������֐R�ǘx�u�M{[�hy�ۂ��#
�%��d�[��l;j�����'��zG�P֙��F
B�Ĝ{=�����p��j�1���{�P�v� �j�� �#~1����H��nΜGr��<>j	")�����?C[���B��b�Dvw��g�m���S�^ _�@�S�m��I�����QLQ��5�b�Զ֫�5��5�[d\�P���NϓB�X�	(u�Y@�?�0�h�:����C漱q��#hAX�I%�[�Bo4*'�!~�T�^_U����g��'�K��lԪ7�O�~K��{��f�@���*�W�l�x����r��t��q���� yD/E-;I�� �˦��cԁ�~�o�J1�q�Xl��^!�X����x\�"H��Ikg]���Bm+e�ߩ�Ei�:-%:��9�D���z?-A��`:lDaоL3����q>5 ��I�����@��<3 �v�g]����t��4����c�S�\��c�f�\fC�R��^��2i����$f�KA�\t8t�~�}���Զ��ȸ�ϰX	�7ɦ�����(�lM��8��-뺚��n��HTFiw��������Vu�C� }��]d�Êz��^�+y#q�p���U���J̖��*&Ǆ#�\
�̃f��{�Q�=+��W�"��\ym%C��&�M�)Q��l	z2���d��=�j5p��}�5�v7�$#}m����������g=��~]e�
�P;�6!���o���ֺ�h�*��O������l�@��,�FI��g�1A��S8k�͎�S���0Rl|������j��z/���]D���
M��̍R��]�g�z>�����w�p) �G٢�"�xY��&)<�l�;��%Uf~r��a0����8e���ydg�O��k��4��E�PB";�z�T��(��~M�c6Zy�QW�,E����%�l1�0=�]b�:_%�w���_K�ɠ]�M3�yۏC���F�F�وb�qpm��y�dg�~X�켙UO?�P���D�\]�&S{ί(9.�-	.b�D7�r�+��)��x���Nγ�w���F��5o�DQC�ŗv@�񇘉��t(;B�@rj��F��#��,�ݮfM߼WJ��;�>�x �A:Ӛ1g��B��l���}3�K7���&\�������z�d�nz��#u�$��}`�HpW�O���������&�!N�jG��V{�[1?#���7�Zf�K�5i0��3����~X�,C��-���@x��mI2l��
@�*�P�LF�}�����)��X%7#U���V��tjhu�Uy�-�,R�Q��^� �0W�:�������_f��8�4^v���?&NgwyF5�ajum�&"�h�ۂ�3�ˑ�
�^�<���E��w�mf��wU����,jV6r�e/4��!��\KQ�����m�Oj��:�&��|a�8�	�2�\�2���h�q�A�������~���:s�$�a����|�±(�
�� N݉[�f~�����^��[����jj��EF
p�SX'�Ք�m�F�p�c����
R4��Wȣ^O+���\�Īc�ܸ�0)9J?��q��� T�\�8 ��{k������C=q�� �
����˧�S<*M���!Sq,-���+ u��1�_L�'VQT�Ҽ1V�I�1.rDz���>֗��_R��s�70]�������
A4�3��C۷8���C�T���e��ɨ���-�^$�	c��Y�����fCp)��$�I�|��H�f4�Ot��_lU�~��:��X8�vשgo�z��(9G�2��卩�DD��r��n"����{���� �U?��M���(�q_�;D�8�z0椟�ų�u3�z�Y��>4�m��W%-����1�wH���^�8��]7O���(=�gs,7 �Z�CUG��?ʵO'
ou׹4M��x���֯�l�-�:���&M�dr�7!a��I�N��)B�'ID��#���燴��dKR�lW[1�:�2% ������~�\�uu
pu�7��
��M�0FC�H F�(�j����t�LQ���V��,��t����X��\>oCl�:	��_���ഀ�L�r���gU].*�ύ���D���W�#�zc�q�öX1F����x�����kz�4���Fؑ��r[�CZ�=�/�rn�C<7��F���Ң�R<d�}O�8��`T0�zP�O�oC`ee�5�t��vI8 �H�YkaHb�mDw�҉;b#��3�
��Gb���,ϖ�.�6!��3�ʰ�`�!}�mLm�S���� �dF�;yl蕢�:���������(���������iF�$Fw�n1�"��h��n}��t.��
�x��Ow�k��Ĭ�#��:���^py�$3���%�����NKڦ��̕}�5�ZM��y��H�Ꜫ|��;�;B�a©c��i�5��'8�Q����� �y,����!��7�)5kJ�ߵ��9�0ΞM�p?����eu��N��~� �/#Q��uA�q�#����#� Z9�R:~~̌8"6��X���O���#Z�|8x�1`.�P�����>��[�|{��7^֖�-y9˷5Pa����=�zR�uR�7�k�jQ*��9���}(\8��<e1�ø�n��p�~�lJ2!�H�3�H00b�@RQf?�+,�C~���R{s�k�nm�w�K�*Ϻ���%8S5FDH�|�0��093�j n�J�X-~�)Ea�|���y���Bu�v��O%��1�-ٽ=]5ƚ�}?���?�J;7_C�� P�yj���ц*O�0��s���ů�5[-)e�H�����BY�L��L��s�C��6�vX}S����<|}����>�QԠ{Jc�� �:ް�Q�XB����9E��cE$�#z�\�n�%��Z/l��׭v;J�p���eZc�����7֫R��Dv��	��p4�k�QN~"7(`Y��e��*s��I:�T��gJ��MΛ��-;֌&ۆ�(q+���1Q��oٶقpc���w�K�2��)�t2>k��~cq	S"�Z
<�vY^c��Lb�2�}z�X������ܷʀ����%�Ü�A�\�rN�Q�3s��̩����GH;��C�InF@�bgi��	��Ӿ쫐+���B�3��m��!6uEz��B���E���� � H�L~w3"dv.�s����r~@
ح��أ6�6���b�zT O�U�z�����4�������H�=�Vml
]�Kt�ԅ&��	h���g� ��&P�����0���8"W|v���qc�|!vhZ� ��ܵ�����/�s��d򬚢� ޾��syu�ٛ��
R�$~h�+	A�̖5v �,�(^������U�K5���VH�QK�G�
����t�{���3+t�ܩ�X1����:X������lly[,F�g�5��@�eOO�/j��k��P=E����_��c%�?
�G�8�"���$M�C�1?��!}�[���@�o���r�@�J���w���0,S;�����ޙ���;���B�W:�1��x���5èTl薚l��6<?�=��Sw߀�f�m฿�[0�5�b��a]@+�{�6�����Z�K��S��Ys�ܪ;��QX���`�Z��0�����ze�:�p�����O��<��c���ꏊ�\��ի"�~ �0��9*;s�#ɒz�!�����3��jOR��@
ԩ�Y$��Ǳ)��U�R�ބ�*]�����2��/;{�=�.��q�B���H�4�1�9L��vjwd!¼��+���~���$�&
�f3���,�C�մ�]�����tX�[���*̛G��YP��R�h�Nސ�w��(*�P�=/_$� C� Ğ�P��-Ʀc��Ss��lYq��-`�T!#H��Z�fX��T��nA�O�õuU�����5��&���""ܵ���/��"��sF��8�-��Aq5k�xIA�={�9+y�B����}v��G�4;��੃T$���f'K�����Տ���g�]JS��P� ������W���s+m�O�^i�>{��U�gd��[��_�K��FK[Hey�i��T���r����6U����$�Qc=`�(D*8��E�AM�WpK�N�oPԂL�E���m� $�� ��)�<F ��f���&i�9�4)k>��Ӱl�o�u��ӕp���&@q*ӫ\���f6�C��:��[O���c\}f*U6�f>�7�����R8���1G'	gN᭐��M���[��
```

**💡 Solution — `images/pic-work-02.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  �{   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  ��mdat 
&e~�2��@A@��/�xq� �"�������ԙ��(4��=���H,F?�P�n�����`�3���&!oG�Ow"BARJ�s,�1sW��!���R-\�����jy'���>*SG�wwQ��]m@��m�E��~7}S�*��]:ޝ\O�<G��+V�K�L}��Vb�Ŝ1��0gIx�؝����g�3�9l>��.!6��Ղ*�?�d}�?�JϬ�~&{��������Ѓ�������R�_�ڳ���
YϙS�/�P��q��?�B8���ж�Q��S��=b!�&��/c������Ty��nn�R�3�u����m�3��0qs��+���/\��ZD���gf�1EۋR��)y��&,�����k�<��ͶL�L��z8��ɩhܹ|^��-��<�`GU�\��߼*CO.{��՝�kǶt
������zv�Y�E�X�⥬ `3#���Ƨ��Å>\���oٙf#�z�~��ܩ{��C6՟���������csO�=�
*���_��/�DƄRk��ڜ�,딆��_#�W���J��)Π����-\0����yݝ������C�'-?V��ٚ������|�]���f�-f�8���fk����_����d�g=-�HI_�D}3 q��As�,�s����('۞�p�2B*�g1b��ѧ�C��/�a٫$�%C�pl>0���	M�`1\�ҡ��c4�Ԅ��I5��X�t�GƼ1*�j��]���=N����9Gߒ��Ц4mP�G����
���,�h���JV�a�Ұ����dx�����_A$V�Ʃ,�A>���h'7�,}����h�:�E[�)G.��s���3h�>��~[IeF�q�������&z�ʻ� "�C3^]��J��9/�q�e�H�I��8�A��W=}�z�T�ߦW�Bw儵���OaA� �5�s�(<���2�W/j�.�mkqwD�%�(�7�N�3��n���T�I~LkfpuU���.��j�Z���F�\}���<Zl܃�':����"���`�S��&B?`>��I7��%?��bZ��`_Q�1r�m��%�*$��d�r9�J.-_��4�y��aE+]C<��E�Z�*B����� ˨v'VO�c����T#�?��9�/���,~�����3$�m�kZTo��~Gx!�3�m7��tl`=e4HhIqb�P�~�O� ��5;7*O��h�0�]�(��Ct�Ivʃy@���?�mw�����N����%2z����Ij`Kp9b��(�*fl�S�:y�j�B��L�3�2%Rʞ�7�J���36�;#x� +n,�T?�$�˻��w 45�̾F�C�zp��C�k�H�ϫ��6��J��"i�GaP�1����+�-/I���OW ]��8^;��Q�m4*�9�R��~y@�@���_����y����o	�w�k�<\&1�T�T��Nµ �̎r���J�~PT�;{���맒�uUݖ��ÜOcV�p�5��M-O��n�mz��7$,���x��x��#�/҆�"����\��A�1w��,����6�P)h�8��I���C���̾Җ��G�NK޿��,l=h�;@h3��� �L0��G�-��Jj��4gp�K���y4[���x]��L?e��3i�w�{�BԢ^D�ƿP�9�~����c�(Ϭ����BT�L)�@��sH��-Da�M���9�)1B�\��q���b����u<�@�kw�q�U��U�L3Լ���,���9���Ή4�|-��@<yf4B�X\SHB���?�i�A�WrJI߇�z��?x+������R��#YY{�q�܄����6���gJ�P����G�
Q���'���Yㇰ�B��]1��2��D1}�ܞ�s���P"��Ձ�*�l�Z�>�J'�D��B�==%���#����g:sЖ�^��u(D1�K�F�Q��}��y,�/&ctM��x)�dl���$0aL����4��y���";{uh��n@"����#N����D1D�Sǡ���u�A�0>��^FRg���/��'�XA����t�ea�!=�%�L���+)g�5�ϸ�� �ҸX�d�;��]�a� �lv��|d��h�GX"���I��S���Ju�t�7-<b�K|�ƚ�X}�q��r���;�?��Z̎�����Ժ�?�|���[>|��Pɺ��+�U+RTp�H��
f� [��9j���Ы?�h���T(��*`��N�>wp���"���19"Yя�k���o#�gt�Eԝ�e�m�=.T	k#�̝���ư@P�?���£�|j���.��"��K�MO�=���Z�uW�1��q��L{��>�%I�=b�~n�d�����	���]��?�KKz[��9S3651ͺ0�*	C]����J��4!c2/�f�x*܂��bm�F9_7EZ ��b���w��r�#������e\�J�|N��a�$h��������Hd�L�,��|CL@�B�!���6�1�M���J��[5�������)��޻6�vܓq,ӥ�$����,��[<%	�t���~�S�r��S���A�g���Ŭo�Zdh ��P��M��e�'�e���2�	�A^��P���lbeC��}��,��#�/����)�t����#�xW��"������WȢ��U�������B�����Oũ5˶��&}�<�}.Ĕb%u�H�q"7�v��q�W��dOO��K��IPH�"�|C"��]F��v��u}��z	vB���3m�4F�1�����s"+e.��)����c˛��4wg|��ڿL"|�>*L~@�{ v�z��կ"����!��G��y��MmQ�rE:9+h�b��b"g��Z�2�t���ی'��[3�5W�	.�N��,Ħ��MUY��.�1zNB�>��I��[�8��^�qB��ᴄI�䠑�ڧf���1��m����[WtD��o�4������,UQ��l���6�S�����c.h�"���:�U� �jr�$d �M4�7�fWC.9��Q���Dw(���B�oX�7���^0��֓(�S�EUA8���M�2��k8N�D�K���_��x��@XoQ��tҵ���*-��&�y�պC\�s�$E�,g:ޜ� �|:��긽��3�v�D�@a՘y0���K�6w�e#�*c;�ib1\Uv8R�,���pw�:HM�w���!��k+���%�^[Y�����#����H�y��=R���x4ڶ�� 1�D� u����4� ��68�E^��b� Xh��!���j��D����!;�;*T��G��&��ʢk�g��{�`���=���LET�6_��*�%��R���I\'0���j�CQn��iVVd�A��YG����ί��Y��[��\�D����X-v���m���,���*��ބC�|�G代�~�J��o�����:N�$�G��1�+`ʣ$V.3�5�[����λ���ȼ�R�
����gsK\�P��J�W!m)�e�%]N�#Q��w���@:�o�T��= �����ݤ��f��E;��hj������*�{���� p= @��H�ҨY��K
Í4�슇��6%*����~����`c�yA#I>��귙�d�J�B�����3`�����n_N`Oz��ޯab=9p5|��RG��z�;���3���V��I�m�����]7�9��0\�������"[OS��@"�4�n�(2G��:�"���f)��b+sI��*+3��c��ʾa5�E��EY�˄��_����+G,𣀢vn�/Uq�B�̑-�D��qH�IT.8�ڂ�[ ��Wn8gأ�Y��8S� V�Ѻ���; �����B�nA��l��B���<���n:x���`�е�v��s1DB.�c�D !����`[4S��T��<���3�8�+L6.ߋ+�"�:�@�az@��䏸�J4��ݦ�<����[�U)��������>�wn؋���`	�lx�}�g%��&b�y��`A�O�f;�"r����.�z�Z�`_������@�B�Y�71	�g�l�C��wBp���{D��05ߧby�v_Лh_��񊿺�Mf��cU~�U^���Ѹ�����7ҽU�+�#+邱?=�~��~ʜէ5��`U�	[Ӟ'/���e}G��(�T+Os�Ǎ� �{�Km��~��R�����i�]��.���ѭG*�w���br���7�کZ�&��9�;�������T�����|�b'�Z$;���r�nY;\5?字�db޵����k��!�qƊ�y��҂9��\\��=ͤȿ��\���
k����2SZ�R�.��t�uG_�8Ol�&.��V��@�]~�ƜO?!VB��題E���f�Vd����7td��i�w��Gj����*�/�kQ�T1���T4({=��yߕ.}���zBL���991h<�?��Z͚ �������,�gv�N�4�N:�����Va"���cѰ�~%�r����Ȏ%7���GG�ccV��t��`z�W���O�����ƀ��%	�����_Z��bGʞg�@s��i�0{���C.+�*%��W��k�@�[܌c8�f� *�nU�ދ�ؑ����5`���	��n�嗪ξ��oޗcl �pwW���yX�5OjP��������\��e�X���9�П�p�eo*�����h>��ޜ�^vIG�>���v92���X�0ϙP�.(Ǚ��bi���:�gg��|O��(�#�?�>>�� &�}��d�G܎���c����e���va�����*p�<.��l�o�� ��\	�=��A���e�#ņW�f�N�d�l��r���ݯ��F�����3+�-(����(e���d^c�S���D�#������@lĈ�s������{l��5���\��a�0>'���ay\���_�u��1��(����G�خ�
�q�u��B[@�Y�$-zw�~��o�_�_���ln�]2%����?i��!������艚5֫�\�2.�j���W�Gج�d 䞎b������G?�㙖R� �U;�t���t�X�������K oț �셁��+�N�Գjbl������c�=!�̩TEN��	��j��z�DʌP�X��8^�dy�BJ{�ln���Z�v����ZNeK�j��&�gB>o�%�*�o<��K8�|����i8d��?ˋ�
���f �4�X�'ܷ��c(T�������O�^U73S�	wfA᠓����N½uu�����5���Κ�DRcEO[�8|�c	��WM��!-�B�< �I���T���K=�	A2B���,� ��Iq��!��&�C��2#";�4[�ߓU��
���X��(�lF��h����u���#	_��%��]�0�?[H+��؇j�SL�Ms��tZo��Q�m�G)|=���|(K�&b.�+�z#^��h	���KEN�}(k�����N���m�(����la����%z�j�U�S�4U�η�T�n��ܳ��4$�f	���-?n�����#�p�Z&J�9�Pib��13;/����A#i�h%���ԃ>mh��UeU�
g��J¤���5�l�]gR�6Ӛc^;{~{$���L�1]ה¬k�g��2�WB�|���d<nH��dP�BR���=�e7����/�,i�hG�����k�e4w	XG��o��ɋQ���]�Cdy� ͒�yv'2L~�-�T~Ɔ����o��Ӵ��2�pWݵ$�jf��MYq'�����E�u��݄����f�rqgE�,���xNނ�1�P��7V�W������{����S������e��_>W�f5�#�<_�C���/(B�~�i����O4@��t���	�4_�|�������3:JQ�Ԅj0x�i99͘8�ù��T�|�Z���.�S�B��[��nh�6��7��0欤kXy��\��!� r;X CZ���+��I�j��Wh:DC��*���Ƃ{G�6�R�}I�����6�	��tj��䚰�χ.C���P�9L]L �����Tc
�f���!��������r�.��Κ��2��Q3�̅��f�9���A �Q���S�o+����L3���ub�o�$R��tyŬ]�2����@�rk�e>�]����go���+��Q�>����+����K︭Ϫ�����h��a� n�8�~���%�#X@J��싑���ҥ(��/��҃,�y�{Ui��y����J�\�������Yrt�uG�ϧa81QõW�2�:�
,-#\bx1�n�s�`V�$���k���:6�m����Z�ÿpQ��ݡ�K�o@��R�{���F�����H�%z��p������SM/_$�]�)���a�q��T�"e&���n����EɆߩ�s�ʄ!#O���E����垩��L���7o���l��#�_�ȣ���lfl4���㕘$�{�s�y�(��M���l���䯁�.hN�����[$��"���&jwȌl6�v���r�r脌���_��(������Mb+��G����E!������/�P40��JA���o�-���?q����c�/$�%�̶2���S|���*&��)�b)���(+�҈z�fA{0�7�*RG(GGMY�W�j��k��t��H�W��fyb}i� �*S<����reMX�3�Y�g'�Ԡ�{G�g��#�Cq%A��$��w�*�+��1��k�\I�P��BX��{���r@'A�+�����/0��o��2/�`3�k�";�4��s&U�"K��}�6�Nz�X�n^�o�Ƌ�����(�v�l���avG�Ckesb�?9��E�����O3^�R���o�fu��LYh�����W7h�MM��"��}9�7�+�8�:=��+��6LH|��=m�fE���Q��s���sGp���!4~Άp�'�h���|�aٮ�Fp]P8�����B�U���'[O�G%����[�Pl�3P3O��P��*:R�Ivi_Xə'�<��.hK��X
����o#$�$��N�]�����7uQb�/,��^�{���>v������ʝ��e�z�<�(%0�BGt�k[�d�(gX�A�����t��;{,�W�Q��Z[h�5�8�,��{�!��7�I�ퟙK��mi5��q���aϔQ�z���:+w7i�yv�ݲ1�T{���ʬx��g|*_,.b0�F�2k���P�s�?�W�C���`�%���z�6H�Dpc���믗4�w�J��R�i�)Ș�T'��$r+�AK��G�8�_<-�������h����.�����r��6`hU��<C�q��./����|*�ꎗ�u��	�nÅn#<��e�=4sʏ�{��9��h#��M6��,�����Qq��/2Χ���aB?��3�y�_��<�|�J���_�����w��[��J����m��� �]�p��c~?�?�/d�����`�bmI+��ZPIgz;�A�L�@T�@q��xL�bwp'�>~r�>9��V��nq�Dc��t��c�e���� ���Nv���)��b�\�'y��{��68��A� �a-D�q&����x�4qʖ���߳�	D�⡈�:cQ2!=o粗[SK{�Ѵɘ^:b����0�K���"u�c��I?��Lx��~��a��hǄ��TG����[����|��1���j:&_�lbu�<��1@�5I��QO���������dLH;���L	�$��^��#w���-A���n5c���q@L��C+��%�h�]����3a��D�yH��$�htf��4���`�Ӫۛ����m��z*2��Agn��u�Tl��5Y�hg��7�? 7���R������w������](4���ԟ�X}ds»+������a�2�&���_�Q��@@z�W @��Ɣ�Y6t����@�찟���L������k��ɒ�B�˩dQO�u��#�m�V���� �1;y�wJ�v$�#K{=�ԓ�� Y�l1�Gab�#����I+�j��>9���`��S(㌼���E�c��GM&=[0�S���z�����W�3���mK%�j�[�2I��Í�[*qI���؛7���&�~x����7��v�|Ru���[Ӗ�S'�B�K(\��t}(n��D����ފ�f'�DG69e:S�B �N�{H� �@��2j���m��U5�WUw�`�}�3�>�Pz�`ЂUAI�*X��T�u���s�`t��v[�)_�ඥ(�I,��]z&?���*A���/}�^Z����3x͗s-k�R 1*5�|ݴZ��^��/r/����V6����_%▰i�VbyP�f�<_�ֿ�<O����}��{x� �GM}���o ��!WŬ�W�e�w�	8��ջ�����ÿ��M9.&��1=<O��?��t�/�)���q�s�<.+2�͕��>5rOAμ+��(�hk(5�'7�н�+���u#���fč���R��=9�׍��h;�.ŗjP2�涗L-��j���T�a;]qm�YY�j�gi_J��u��B�3g~>\���uX%������A�S8��A]�j��,e�9�Nm�"�����Ȇ�0�پ.]}�	�Gg�e�ŧ!���tJ-���}���+x��k���{|�TV��~�>�]IIV��K=O�"O�8�qK,,×G=7NP���S�~ȕ,G�T�1͑�tUp��EY�����_���T#U{���ۨM���6�Q~��e�Jƣ���í�	Im|
��',
U[鳩�b���Pv�_g5��qW��!h�����[�G��~b�&���#�ۂ|��%�BX{M����'��?ó�KAkKF�N��C-��k�� �ܡ�eۚ���T	$�� �V�g���X�q��J����zTϠ�;'ރB˜�h]+�$�`���;���iz$w^6a�6��8�ր�9��k�1�Bl�V���ᠰ��=(��3Ɠ��Y�"�{��
�L2	�nNQ@��ۄ:����%mQ8G���E������lO���U:~����2���ͪ��,qK�^�]455s�
�f���Q�?��!F\!Cz��7cP L���st�!/�N�J��ĕ_W�"��\���:�y�]�g��V�m����q%���%���[6!��Yq�HO�ܘ�6��ay��Qt6fwB��:��5��L�s�a{Z4°lIOǘ#��]+�}3�����7?�2�~��GW��g~}-�zi#٘B�-�vc:I<�9�Z�=cqr�qe��얁8�@�%q&�?"b��!�������6;�����;�<Ńϫ�+�.2��P��G�j�6�C��t�N�=�f�""-�sZ��c?}C"g&#�v}��O�����a��,\�����s]�^��^Sַ?�����>� '^��)�����9kr��;_��8)�<�\���[���f@ԘI���։����Zw@���p7�DV
c&�4�M\o�B��+�#-g��x�iֳ�,��Tش
w������ʮz���B��;R���Iݼw἟ۙ~>I�!Y��:�B�I��y�ˎa���a�+a�X�H'ܢǘe�f�%'^�M@�PO��\2c�iy\Z_��rUl`A�:Y*�5�3����*E��D���5#H��QH�C��#x^g2�_�>��S��9���Tf�O�0e��7�ث�D�� :�-���17�e����i������#_Tg�t^��%9����n�u� TvS��Ԍa߆��i:��5��ʛ�h��Hg���3�S�`���ڜ�'6����I/��O�N�+�#�u�[��:�JlY&�(�.�g�˜�=�A�Y��
R��c����fSx/n�Mip�-��ħ��\PP8�$���s�@_�o��/�AX�^�L��������<��:kZ���~�[�)lg����Z7�I�n�� ݼMԩR�u ��2=}��c��9��p �5�&��F����		���b�������Sj
G���nTC��˨}��phă��B}�J\JmBu9"����l����)�k2a��}v����|o˘5f@���r���g4�����3�I�Ν�lV���W�`e(4uP4���ywG����n7~������K�N��gp9Y,��GJ���~R; �6R��	掂�Q̉������Mv������頚ԗ�����w�w+������{Q�N�uh��h�߭y֨W��#�(�s#���A+8��h{͌Α�c�l���`����x"��g���HW�[�;k�����V��F�${�!�zrD�g.�#.���C���|*���m3Q�Bq���AQ��9�v
7 �i�ڙ�\.�$џt�p��=�x���NtH�s��U.X� ��4���2�̫��s�pG�`(�cN��5i��P�U���wp	zns}���!�G��<���������݃!3�[G�#	������:�&l�@�̬��]F4�X��	�k�u���}��6$ER�biX�n�K@蕒�&%Db��wosY���@��ǜ2���C��~C����[��s��3 n[����hΊB,ǿ�5 ��"f�v"h�����\y���ڲ�N ��G(ԍ�<2��`��U��)�a�7"<��ި�OR0�A�%X�z 7U�w"���U��Vh�d��P�"v[JZ�q�a���
\�9�rJ#gqFCL���^eV=|����O�?� ����O��݋=�77H�������b$�]��Yf�;z"��Z��:;v�%e��W���>���Ӎ]�t
��ц�b��V1���+OQ�ђ�[���BĽ�I�)o�LR����_�I�؊�	�}<b3��صҟ&�m,�7`����`�P���R�`amc��͏j�S�K��(Q�E�X:���؊��/Y-Ʈ����W̹4J��)ޘ~�/>D�ዘl+O�;瓳���~�.��l�V�j�t�a�S�$u�O�\��\�g^�r�����vo�-Z��S�W��S�$u�S{s�HXL@�y����4�5^)/��&ɛ)�[?fCʘ�3E%��{�2'ӛ�:A��a��0����+|�9�X)���4m/�I$�nn�
��D�3���`Esb��P���`4���	9[���� �l�l��V�e^
��Dl�g���C���6�g�/<���l�^;�*�^�z�%"�M���zݹG�n񏙰a�.����l$�~�FՁ�� �zl*b6���؀��6�8C���]���%v��m�@@��cD�N3f߯�K�3o۷+�3�5x���?��p��p̝H߭}H:�rմZN;�Y�	�ߛf��c��aPw�/3	t��q�-a��p���	"Cd� m�)��<4����t��t�bq�֮���92C]��Dӫt��� �7`M���Pʣ�;n����UC>B�)����@��.��63:&4TTϛm�2�.I�A�97�G@�hoKQD��N]��-ֽ�=�'6pȆ%����(����0Id��dt���,%w��L���A���'�y��#�۞ER� �5��g�?�k�J
�Q�|>kD�����u��U�ȵ�U�pMg!��(����y*�>��<��.�k�ųW9��FKQy�|�0�މ񼜡�����T��f�e�������\��8��ad���������-�q�ӊ�&�� -���jK����i"oF\� Ӫ��U�����]���h��e�?�y���s����	s7'��0�V�����B�V���^.��կ7�SE$?m�����\�O��B%�Ѧ���UV�&�k��o⦲�T� 0�+h�&�ݖ)���Q�2�V��L�D���ZҬ!n��4a+��A�����;`xO���m��0�cRܢ I�ٰ�9I�����5w8cÍ�J���*�!*'��y2�oG����0i5�f������y��,�O��@�(
��@�vY.�|pH}����&䗭m��q��j@�޵ȳ�� ���0T�@2^��*�>Fz�������R���Oe�dW]�j/��гzu@@t���}&e�\ޮ�S.�4;ؐ����1�E���t꽫厜��Mc���]�8T�-���b��÷7� ������R���,��h��^�� � ����R��툆�2�hi�b7�7v!p���]��JX�sSH���B��� �T��`�닲�w��R���W�!�����H�6�ѠF��T����c,��ß�G�L`�2B�Pw���s�����Sp�f�O��������t�#o��.+;�����ܤ�V�f��oF��  ���6��_�p�
Jdg���Y*�WG)^���lۡATu$�)"�̝V.�l�Ώ�F��r?|8�r-�S֩z���@Ee��o�����'��G��������IOUyż��P�u�1Sw�����ַ�ɺ�؇�K,�V���z���<6�?F9Sч�����Os��rZC�$�pyV4�,6uK�M�N���+��Ğ:��8����w*��V $1Ү����P�N�M�ol�u��6r	�̱�w�ú�����Pl2�.뙢��V(Ѿt���S�*��O�U%$�0#
�a%ʤ!pt���{�� h�z�A5���-<����ǵ��@(�?�~�!W�W4ѕ�|�w���J¦l$��,��	]�E��)�s0"ɱɷ��J�����A�t�U��  ʮ�H�G|���ᴦ�u�T�0��"���<g��{v$y����U�5�#{���:W�Y;���=�����t���`�h���'$�Lf�d�8�>�Q�3�M��E�)�l������|Wڈ�m�.�C��`���n���\[�O� <�5J�U��y�_�b�و��;��2�w�W�q����My��6Ʊxe���f�.�0�
Q~���RQ�}H��M�b�M�ʛ�o��d�ws\)TI	�#�>���u�x~QM҃����w�ݬ��!�����o>�y"T�H�3sQ�
�)�$^Q�����R�>Z������O���e���)'�7S�\T�OC'�
�i<1�]�L�u�hۿ�������n��k�U'})�`�ե,~�2���[�3	h���qH�m���'�C�me��O�x�d�{��N�^��)(���P,����� De�u����h4���%���wy��p�
2�1m���\�>;��� �g��K��J��l}�.����;Q�M�� *m�R����N|^��T���i�I�.��^kʭ
4�d7Vi�E)��M\z�������f
^�����v5;ja]0O�=��O�d��D㕳��@�P��k%�CO�J��p�e~�����"����1OK+dC��_]�Bc}�݆E+�L#��\�|�V� LՆeB��E�\^eA�m����ҦL���i�,��f7�x������-H@�	JQOJB1�fY&i\GT���7���U|�ka�C���0܆r��d�x
Cz�]gw6���z��v���#~~,2¾/\̈G���6���٘.jȲ���X�NC�r�)|��j�A���In6a���A>'�B"��{ 82Z�n�BЖ��;����D�P�'���y��JH��|Wl���b���l?��.q:}\(0@ ��-zBrV<8&�Gs	(o%��ɗ7��j�f�ģ�2�N�b�!�{���Dc�T�Pk�#�0<����X6���܋u�p�Ta���~�Ji�<�$TlO%��w��NN����a<�V
�rܱ�Q|5Tb��-���=�	y�,t�o�g�R�\[�+q���){!I	�P���R�z�I��:���Ѱ���L�Z!�J����1�"�bo�l׸�$r�	�	?,���#^u���b�ê�"��<����U��ŉ�NKUI���<D�t�i���Ga������#��c|0�,[�,9��Fl�kk����k}+�͇��ZKA���i�-�dFO�kR���y�Wr�/b��T�ѧi���Ǒ�t����IQk@�ӟ1]�bH�z �i� �r�K±�9&��T Tcb��v`���чĀ#��XG�]X :�]��}��s&.�����l����@b� �hv%�x�x$vk_x�-��p��6����^�3F�w��ٵ�g�'��vv<y���7�M���A��w��4�yZ�3�m}PB�{��VBn	���5�L~`�����F�b0?���!/_����>���v���K>3���e�6�O�=�L00���D]�˒Q����qMm�0����?$�8�ԍ�x>^W4�z��J���Ү����0��.�H_�<<�ѶMA���E���4�|QѯyV;Re������Z�v��Gl0�B���l'�����ѦҞ�˶�5
��t��lY�E` ���@CvYo~���~���ެd	E{�'e�@H��W�I�_�?�X�Q��eg�m�������0�|kO���E�N2
���$ƾ��bj���~S���*#��11����6v�Í��P���C�S��h��6�"���cUi�C�7��7j�ß�WR՛Մ���D#�Q�N��uv�.��;�j#�6:2QS�3I�����NmX>_@����#����A�j� �ig�>j�uH�v���?��#lF�G|����ގys�y䱖h�AH�L���|�d�
оL/M0vM!�c����F+��G�l� �e ��U��~��ʱ�jg�	<g��rhADjԪ�i�`L��B�?(�x�BJ���ጕ�t�ɟ�ߏ�5b]��eYo)E�ɱQ�T��laO9�wډ�Uꭏs�0l>��
���옦��pڷ���K&>�G��!��p�%h��엪�d���B/����^��� Θ ��pK��S�!��h�O>���5B[��D?��M&:�DjRE��x�iB\���6���7]�������Q)�Z6�ߌO��SGQu��Wۉ��&1�xxGa�V���6!_����uD��P���)��Bƍ�����ah�A�I5)�U=�2�zw�Q%��uk����i�cι���g��ف��Bkv���be5&�[kt�W'!�J|�w��~ƓF�)PI������`��̘�)s��H�v5�"��m�C�8�?�g�>l���L��Ÿ�V���X��9�"
 ˘�?AOl\��5*Ȩ���k[�Z4,�`.����*_�����%W�ن�e�3�eS��0��bf2:7���J�o�� �G�Y����ʝg��p��ma���mn��Ǫ���ETmä "����?:O���X����/������G�t��F��6q��5��W����XE��6�A���'��/v���Bbf�B����#�	ֽD�O�����6��)
��~T���ʠ�!=F��u���1)�~���9�h�ȼ�<&S��䰴t��jO�a逕��﫵]nqE��Q>��9��:)��-\���@m�4:��]����upd5��Q;.�%��N�8��f�i���g<{{IތA�A�v���({H6*֋ʲ^N�E���΁�Z��pt�X�bu�m�W�y��KdHU+^���e��+A�(���و����֐�d�׶����~�| (:�3��tL����H��߷�;�42��C���5��r����Y�;s7V�8����u+h��Rַ	��~G���s�0��n��|�=»K�y���5/���{���6a	�hO�������F�Cg���<���9��.�`���(lT�Ϥ4t#ˋ��'�S���*���{��!yJv1��
��wh&,������n����G���s�;ӫ�6y��}z���q�Pa�����W��/��G�.(��m0��=v��]_H����O�c蕲��� pc�y��D0 ��M��a�B%Q���F��Ы
��T ^����2��LQmz���1�*�Q���D��fu�(S�v�ԋ>;�ƴ�����!a��( ��$�!
��|7��[h����AWW��>�G��TS��Vٶ����{dGS��fd��z .0�O2�����o1���o�D��}���HC��vx'Z�r�m8_�اU?n{���OP_2������g*t'��ִ졤�u��(Q��T9����A�eȄ�Ouw��6���G��fklj���!\��רE?L�&�����h:W�P�h�\�y]��%�ªF!�{�=�s���F�Q�xԺ��(k_W���׊܏|s�po�~F�(�ً�Q��\.�9�'-�ӧwLab,�\�����34=�ç��R�>�_���0����o��~��c�!R�kX��Mg�	w5���EI~����p���<F,��5���c��ST�Bh�'�;�����7�Z�i^���9�[�$��n�b���f���*qOD[AФUeƀl��уc
+���%�q^��#:�%��o!R���G G���B	��	��د��-鷖Ys'bV�H(/L�p��iٿ�D��8��6X[�a�F�Қ[/�����YHsk�˧�W�d��:T�BƌJ)i���x�#0�|Dt��m��Bh�;���F�\2�c׮��Eߚ[z�oj[���^��+#y2\Fփ�=@��w=z�įo$�q�_Ĝ�)��g�4�KN)xaS�%��ƥ=>R4Ӆ������y��&�����s����I�J���D�Z�M�~�}�t�Z���6�����Tӎ%�U�T���8P��X�������d)q�KL������L�ZR��H
����3M��#=��?���ua��f�S�B^Ykh���/��Pc��sj����-PH� �ٞ��\��4��6wVhch��X/�5�#����Z���1��UG�C�"�bz�Ӊ(7^p�߅�ՑC^��B��5����~�ӥ��R�D>�n�b�8�"swf������kTL����`�Su��nuK���t	�p���G=Ͻ,�K����yCa����'%�+�c�i��{�4diǈ"�m��bdt�y�0�e�p ����,y��}� �n��z<������H�5�=���B��$kG��'"�J�Z��	�6����ڧu���ѻ�8\}w1�eU�����h~(,zS�����h �g��KW�:-҆f�~b=�0�Ҁ�;T2 X#߄��=I�zM�*�=x�#����k��\��F:�R��RGuˆ aH�P���\0��j#����c=ku�Ӯ-c2�#Dy� oUc�*�:����W��Z�~RE����5A#K#*+����S�����f�Q.3�	�r�Bp=�m=�ȶ{.�N�s º�T����1������Q��-�� ��]^���4o6a��ak|U�@&˷ @w��§�_Ad���S�V�s��Kt��^T'_���?)^���Q�#�;i5B?��ܹ��0RW�
"�{�=I���D>��ڏԩB�0K\�@��b�6�4-Z}���k�����A�{�g[��5Y#Z0%�.�ڸH��<u��3���+V��\4�'�V4z-a�0��g�\Jب<�?m�z�]`e��M�d>�[��߻Ez%~tT��4
���ΪkC��Z������ �6���ޠW+YɈ�!IGv*�>�*�u�B��R�����Ny�����O^�8+�h�&���n��m<�k/NY8e���n�HU-��p)1���T;��V�$�Z��ɋ�^6M�m5�ܘ�3j~!�U�!v�zq��!�Ź'A���V�A��P�tm"�b��)�MaIy��`)�rPnC=��/�M�_��Ӹ�q�%��c^�1DE�~��A�)!-���J�?�mXM�����a~&�B||�q�(dk����j�w(TG��U?e��d�q�L�� e�,2:�,�Ĩ�T����qge�u}�j2�ɿ��	�.�s����A�|�*��Á����6���J|�"�h�AL���	�u�і���7�4eq	��-tH���X��������M�^!!��(�����=!����-�����2s��7؇Q����,�,wὠ����7���m�M�༛�駝��ם�c]=�ׄ��Æ2��<B��Xc`�(�w��k$+c���5�q.�6��ux�x��3N:�s�#� 
/�__X�(�jn?���M��iC�k�����$���m���(#EJ���)�����&�؎-CJk�c������EK�+d�Sϐd��ZK�r����%�g�Ȕ�F�� }Q�Wt�Y����.�b�2#rWp)���7��BPs��9��M�lZ�<{�	N��:L���9����*Z'P�h����^�;�_f����gV�?ʕq��?�o�|;�}�Q�BOm�t�&�9�+�$_4K5a��b��})|�쾺3�թ���X�� �e)��5`R����p�b֭јZ����6��Wf��a�8�;��@1�g�B?Yf?S.��$%Չ�������B-�����	mӸ�����2ډ�5��ӆpl��Pj<���[Ffpz�{9p,�eiG�koh�=ݥk�Xi�s%a���_��&z�P����a�8�ۈo��o��Px+	���;u;G�id�jغ�s�}4���k�F&TXһ�R��E}[����*EI� ��43䜸����VY�e�z��_����|�9���u��p}?�+@{f��SY��CB�҄o�TD!9J���l_���=|�y4[<G�>r�\R�"Tg	�X���R�K�nm-�q���'�����M�i��_C�E%r\����H#��Ԇ�X����e=;p�������vL*�
����]�[��}'�\����) c�4J��݋�Y�32\���Yc '��;�TTK�l�h͖��V�s%{f�%\`�NK�є���2�Y*���_AVTMO���"D��X�Y��0��do�$$�V&��	z��g����ݓ��7�� �\u�
������(3p����4��J�ZhItw����]-}��%U����"����Ny���9��"E�� ٕ��?��x���M�@��<�����F�K�"R�����Y��TNc%`��v���B�D]�y�g(P���RQ��ۏO0�_�h�)O,�e{{�S1B�Pv�V���$�1��_*�?�'���R�%o�p�u���;q�|�6+P�b3�X(G�c��ݯp������&��]�ONrb�4��ɳ�#W��c6��Ut�:u���!1��/�G^K\A��.Mx|~�'U�S����ѻyRp�xȹ�J?�S�g@&Х�]�=C�C�0�i���Vy�*VY�:�H,z��6�Y���a��	�}ܮ���`9��]�mF{��22β�LT�F��ȅ�;������I{\�F�}����/�%!\�a����-�T��9�.ޭ�a�5[j���1-�s�y+�q~�ә_~�o�<��ϛ�^)�QZ/�zG�#�	M�Y��J�2ʓ�,�w9��<Kv����8D<�'���}���J[v���>:z:�6�\K<%0򰒅����h��<�Sa��ɬ5�@�40�6l���(�n���)\sM(�^����S�Pۖ�:��t�M�ǩgs�7Z�/����%�T͠���n�.9QnK=���K4�c���Sm���,/�����XY#T��R��-7:2x;[;$�;�>��~�-�L�&��y�k��������A����hH�-��� ��U�5}�%�(Dp�E� :��=�T�K��{[���[�u�#�.��T��)r�p�j{���T(��ߩm_�\',����cA��(�L3�^���(Al��L�
��n}F��}�Y�9Q�o��rX���I/������jGH _�����w!��o�zW���lY��8y>g�W��o�,����!����]�~]1���@+7(�����LJZ���e�~V("9�A���Vuv����%��\PѸv)$/��j�]����8}�����PA�^,?��_� ����3��5���G�6�9-����,��e,2ZG�U���L�7 zX[��,8�i_���ϕ��f�2O��j'�_��E�x��]���ѓ�_��
L�[
��bϻ����|[!(	��{'�Ő۞��@:�"p�w��M,�2&V��g�a�M
!S^/\�DЇ�D4�%���MZ����u��;~y4�V�9���h�7���dˉA����s��2[�/yE��	��"�[w.�T��u?�:4�.�Y��	ה)Oe���">���ۑ�$)�E����u�ð	r���rZ�D���yMԉ��jp�t7�;����,D����dCBI��j����wN�3
�pX�\U����s�N���7�T�O�μfl���&�^���}��"�Iǯ�����?}���)����� ��9�`�ԤH����{v�x�ݻ�W��8K&ɛ�O��d[SVOs�Q��n�.9s�Kd���ΆL�W`�/�I��Լ"���#�I��L�o�?�0����i"f�ta�<�|�Z���)b�W43���ў��B�'Y�*��U�=�����S���p�^n#'6x|�t�[\�jӜ��f/�ܚ�խ`��Z�13?"J�Ĵ��@����;i�Z����8�d?������٩D�A��q���G�J�\}9z-;��5���9F@��-F��vY��@�ě�I��E���K�گ���o]��7��V�K�@������ �E�$�/ӻ���5��Eh�[4Hb���B��H-��J+���3��K�j�f9өV'�7�$I?�<lW���1�������W%�oǆ�Do�3[�s?��A��楓��c�&�|��!�l�-,285�m;��z��%fFc�����[uRq�p�6�Su�m7��<��%�- ��)�_�*=]��B7�X����X&(D�=�3�Ǐ����`������t]��.vC 3�M���Xi��椪����>��x���9������)U�����	�A����p�n)��H)$2Oc{R�'/+ @��c�c.X�o��e��:����qt�˶�����_A�ިa��)�B4:?����`���ɱ~��d �����Y}�;��咂��<�B79�CĻ�����%���}bxk��J)N�����k�ı�ޏZ�	ѶrF�X3x�����ҎuQ�>��ϦK7$�h���p�<�u���U�u�t�`|T�6q�o`�m�,&z���1�{���W�����ӈ��R�f3ᑪ��;��d��qE��,�x�b�kI[�=�R�-8��t� �\��g�J�r���l37ZH�\i�bZ�������:S��}������A��u|θE�[4�����ЦL�R�`@�QQʳ)F����֚�!%B��C-�V�n� Hx˛@V�C����P��C�b������j`�>�k�s�5Z��%����K�7�W�-�� /}���1��$��Q��i�^P�\@F��F#��ՁB2��%�6~�v9��g�j?��ox�qb�`RbL�\�b���Z�t&�p�������5�� 5��7g>��L���5\��bb���4ʼj?y-iJ�R�e�Q���]����)`�ށ-�R�L42�~���M�|���i��L���\m�I���n3=�~��s�ة�g~�D�P�	F@�����YO���}�1��?�ϸ3���\MG/f7�A���`�'�M���� ���]�+ld���'��������C7.n�s�H����D��5'�c�l@�����[����2��>)ߟ �Uj�'�Jv&�@G�$��P�^*8h;���o��x���Ѷ 5V��/���<B�*?%۾���z��/"���T�c��.5��ދ��/y�-U>�$��5��თx�d�
f��u1��Mu�K���i~�"���ʢn+�@>i;2��n��#����JC	f������vLe]Q�`�x���cU��$;��±��`ݡY<�]ٚ��i|x�����"vO���S-S�^��4�!���^a����\D�&Ú�Bsy,<)��d���ء�6��蚾OM���5.aM�`G����nY�P>�s��YEُղu�6˅Bf�K����Qh�sASB�}�ᭆ�;�T�K۔��-ݟ�>Vl�d�D>saJ�O|������X��&�i��ǭ��}хI+�~�}�ח�<���*�9�D|�т����h,J�>^�'1ڢiK�+�"��fT�=�r�o�j(~fMZ1�"�v�H,d��o��e����s6����S����}M�D��6���]�<��Oz!�JZ�6�U��V�5�����]�A�>���X{���t�, ^)؁ ljA�wv�Sid�v5˽Hd[���$�,͵X�(��P��,I"J"�mBaPkei{�\�NW�ax�2���IY�Þ�)ՉI���?K!n�k�%?W=Z�!u�0���!�"
ZE��6HR�1sq1S�f!��b���2�8EFs���U�O��B�N�Ů������Ӻ��00��Hm��3zf�LTt�O�ݙ�u�����u	s18l����|�hO�^�@��]zߑR�B3�=��~�ʎ9qH���okLt]y��rJg+��a{!�{J��Sd�f]�8u��FQ�C|�2�ٷ�*&�~8��,����y�WMV���;��.7���{�k�ŅX���/L��t(͠�@D����ݗU��[+�7Hyo�k�A�&�:s�V�k��Ao$Fvw�[$��/]�FI��nA�Q!��0�&�,�l(��f�!�����V����!2[$=?�0B���f{�ef�'>1��7ch��h�񧒧:[�Q6 �&�j��!���Qp%�y�CzF���~�����ԩb�6e��< �N���>�zVSLQ4�;R�կ_T�F	{�Sͮ�Y�F�0�D< �f!�X��3���������ΐ���[�R�����'�R-�yAL�i<�����#H����f��sڋƬ�	DK�iv]��������|Y	�U���������u ��G�ޏ�"�}��53\p�t(�σ,=J�r�]��������TEyb�V����X&~9���17��P�W�
c,��]��m=_�f�-bv��S鑆v�v�2��7 5���NO�#����u�� ׯQT~�-CJ��2:ե�c܁�B��LH���Pf�t����o���d�	��q櫕��{5m
S5FM�|ظ����(%A�oX����ŌA�pO���qQ_��&��!�mR�n(~� ��F���P.;\���)��&������J�>ؒ��y����U���-M�-��S-��i��Nf2��h�:M����G!�� ����a��s&��t�	�̟��{���$�O�R����B&��[�@�M뤦,��uX�W�]��C�;^�x���������Jo��D+���N�^HO�����B6���{����*��F��V4�Z$�S���-���| ��~��j�A\��z�:"�)S���H�3�-�@�``��#^���¸�gv��o~��x���4�g��<���#�A�n`�P4��Ы�O1�+��k��2-�h�0���:3�զ�|������=�n��0�vN.rD��Ȏ���_ۥ�Ӿ��T?��qgm��G�zT>��T�CG�m)��f�� �|}��^'��I
-qa���Җ�W>϶2K8��mh�c�
=o���J^%��k�o�O�RHlA���#�M��K����\&*��d�re�#[?����N��pOM�m�+���>2Y ̳��������@K��N�}��	AZ���H�|�]p��M��>��KD��1!�@����,�0b1渤RD	@6EP�Qt�jʙ�ueab���P�2Wr�av���	�U[������&k�}�p�H녨��p)��Rx��p��>���%��m2�@r�R��y��s���%X�<T����4 K��r>�YXWA�.D]��eO����-��y��Ѡ*��wp;<y�L�]{����7yu�H~�sd��aP����^�ě�D3�hN��ʫ3_���6�jz$��G��lFL�L�m�J���~F�H�����yqhUAi��xP4
Z쒝�����b�)�
}�������.�i�{p�Rig�e��.4����"���=R�-<������tS�.>���H�a�-�`} I��,/�҈�Q�*�ȁb ��F�퉁E��᷑n57��Y=�K�q6��\l�ݬ��T��tn���J��b���hm�:Zː|����i�ѥ����n]l�!���f>z���iS��2鎙�n�Um{Zˈ�}�0T�Lo�Y���z��e��e3� +[O��pv��H�LUa���p��$3W|�wDN�]�����"�b���7�pŘ�a�@ �̭Cʓ�Y �^N6�]O�`�'��ܴ37!V��(��(�Ӈ,�^C�jK$:u����j�/�_b�dWn�z�+�WB�Z⁩<�X����
��Cu�Izﷰ +�e�A���X���_��k7�M����Ŭ���	�}Y��֥�nB�� e7��_q�,��W2o�P��&g�-�c�L{��6�7��yŲ$�p��(�{�E<P�BN�c����si�*�X�o៽�L6�鼚�~��r�t�RGS�6�|��-� jR���4!z�QAE�ѵ;��k[���xc��������_5��S�4���
6�dF����� ��f�4�Z�dhYۃ
�r��&Y���H�_Vx֙p�pW18p��^� ��a���h~b{��R�(7UxTx���i6&��mh�e��d�� �U?6� �� ��e�dW��Q뎚�[��H~}Ъ���k���;�p�2D�������7qF�.3�;���A�A��[�'�G�B�ס���� ���Ma|�d"��$�idtQ��)�q�)*w��6�lж��p��J�W1���C!��-jU���}�ܼ(!�oCM�	��{��\T�@i��vj�\��Od\���)ٙyAλ?�Ou+�^�M}4T��#����\��:
Yn������-��[!�K�5!,i'L���2���>� �J�b��^� ��l�)0ե駶s� ��oi��=���U��U��A�k��/�͟ȩm�!��&ʄ�ؐ�Ra+�����n�=��#��G�F�L��:�P(��Ev����E�طO�e��Ru[��&G��쾖��k��o� ڝ��ޔDry�������];jY�$m��>��%d��'�Tj��6y��Rz���w���X�zMq�h؁.>z���tn��%��-E�o-�^�C��U�$2���scG/��.� ���9�T�������|zl��1I���M�M�������bnN��夾
��9���$?�'�TcN�,�����s��+6��>���1^d_A��0�� ���T�N�쨢��t����lŴ��BVڻ�^u=�C��n�*��5�R����]��}$U�g 7��3!8����)�IiEx�'(vR�M�H��5�H����<�T�?�8OB݆:T�+�%��0 ���:���b�kv�Q����|:�9���Cō����Х+xq����*���N�ցr�� ��V�g2]��C4p���y��!T�r>^�,�.��~�?/��2N�T�8-�;���ԃ��xu�c�g�.�M�@����k�Vm
c�֐ܸ�eY�]��E��zɐ�O�#�	�V�&�����v(�� 6vɊ3��Y��A������$ǝ���0g�'\v���ȍ�<�:׋?S#���'
:ݑ2qT�L��[��ϥrow�8�c$�eyS��]bN�b;8fE\�[H�g��AǦ��|UB<�|Q�/��	����tI��E��))�Q'�����2]
Q���IRq$�� ��5p��2
�C:ÏY��T����*�Pd�6;
�d�F�#�Gii\��!q�8S�n�80�8I86j� v"Ot����c�ș���4l��0%8]Dڸ>�?S��F!HP��D۽�[���f�P�y�5ZS���D� x8@޼K�f��{��FY=���DN��2;8����+խP�O�ki�oXb�1Q���-n�:_Wk��m�$�^�AJ��On�p��,J��J�顫}�¹��;b^P�WV
��m죒hh�$�,���@G,<�^��r��b�y��$ǘJ�ՂûZRH��J��?��9�b���cLn��W�����v	�a�r4����� �?���:y�1ja�s��m؞���*SX�ߑ�B6�����~��@[t��7�ݒ���^�a]�&f�����=���7�i���w��5�F����: �K��tQ�9P^����b� ����.���1��3�"�EcZ��a�b�@
���9˭8#2����)�9��L0��wo��/���}��v��RE�ɴh&`T�h�K��L�N.�!k���#H�;aQ>&�IB����h}��σ�+����r���	gp=X��#�[<��|��>ʰ[�1g�/$���i�`@��#yd�r)���	�3��\��t�П�����溁���m�r��,Վ�g(n؃����(�\��A^Z���H�gP��0�g��~�Ȩڿ=�
�=+�F������Ay���=�G�#K0_�RΑ�Y%���^	 YAi|����%�����z��f.f��;�0����z�q����d���B��N�����b�f�j����X��J��Yד
.0�b��s��K~\7����O�Ķ|�
�$:"y,�>�up�P�lӴ�L�9I�?�/��N�����F<��7���`oΥ��8!j�Q�V����`*w�?���t��G�ܰ8���sFA]b�������79B���>y�H@��-`�j���hգ�'�a�	��>k@H�&h������;�?��8�f��������E;ziV��9���wȨY��>�e{�xʂ��]�5L�T�<Pϫ^���t.QJ_��`o>O�ߍ�(���0í�t�?�Έ���u������)��CN|�`����V���R[���y�gé}��M��D�O����ݓ�Â�D�9�<�sf�9��S
�K�Fi�3�p;��yl�.W��y���uIA��,��&��)��M|7ǟ��>$�Ö�Z[�J��ì��E�^��o�P��^�:ʮ���a(bn�"ʛM%H+0S��gG���� ���?�l��h�F���P�@<�!.�%SPu�C�!��Goa�\2��ƶL���a���3��=���nyk���x�㓿�ԈCL����!ͯ}`C�t��v�!.c���vF[����&Ύ�jrўw{YNP�jtPu��>6��!����ޑ@�99.ŖxiM0JŗX,�����2.H�/NӓX/F˭(s٠�Ks:T��c���H>k:E`X�0!K�,H�+���0���S��W%ٔ�:�k~��N���oϾo��$5?��Dˉ�l��٩�������!��!�/8E��M{ �?3�ފ�h������^2N�|K�x��Zu_ f��8�lV³���F�46�0����g���FJ|M� �@�2��ܶ���e��Sl�i2�=@!��:ܢ�K��fD���>Pp�����O��i�f`���ϥ]���.F�e85�zs�`;���:X\6��u�@P	HM��������qU�؇3���O��!�s��.X�_��3��SV�U�o���H�� �И!� ����_�_�"y���!_@\"�!^g����2�PT���&eԩ�	�u!3�G�� ��_�+Щ���J9�MQ�5�[Q�.2��_����ss��e�!�R8��ʂ�pj�Х�������R��d�x�'�Z,�֩8�w7�n���>O�EU*�ʰqv�t�'1��#-��f�'����H�H��?M�ڏ��(u�m�W��0����^%9OGs��D���֥���e	�Iکu2sQ�'�ۮT[�9��]A�8L}ؠ�����6�J�/��Hi)�3^�p���^��@aA�U�`;N~�&տ�y�NR�K���翦,�����0?��\_[��8K�,�L�F��et�����\�E�Tc�όǗ$��A2�
���+��5
>(�R�y *���{�X7�8(Ns���Ҳ�ﴂ���0��k�ek���3�Ꙩ�]�ȅ6+{	5�����/��U��D�U�}cQ(�#;r(q<hQtm����fs{.�����$t��`� �8����4��G=^�V�q>���ܝ�'�0|�|��
����8���C��+�k!~�Ά�M��r�j�/K�P"�)/{*���!+�EƊH��	��9	e)eZ�<�Ѽ�P"�ᝰo��ҝ�i����Y$kV��0���=$�U�ŏ�����x�(��c6P����Y0}��q�m~u|��N�l���Zmz�)�;~��@TX4ifzY��������y�UP�T��B�x�Ac����!���5����-�39��(Iu�r1�l��'�H�x[�"��@�3��0����O+���&�H.��E��Ӥ��)�Ĳ�Pw\ �	���N��l�R^��-�fy�b� س�90��V�עf�#�-H'�փ�FV�<��-�7��IC��L}쩤��w8\�뼚�sF>�QF��W�qBY$�'��ℿw��~�k�ҋ�|ѝ1=�^�ؐ���ɟ�Ra���>��L
�|w>Z���1��wt�)KmƢO�:����l�Q�mg�"r=%���Es�.L�*��\3w�8�.X�ƴi�b�E��Y7�J�"��>��f�v߷�b�(�dL.���'���*Eg�u~��o�m��+�c~٭(E�1!�F���M
1��q��U*y���L	�^ v�l�<�C��.\���s̅��'�y���e)��t
�dz�v"���]��T���ׯ�ɴ�0^���VwO�Yؒnr�C_k��mlMr���Hb2�rFX�L#`c�g,6m-�Bohu}��x��_"mɖ5�ە�4�:�@�
$,�	ω�*|�懚K�2�K��#��Pl�d�D�����>G6˗q���#X�,�/0��Z�?*�fau�3>��
T��8��<�v�o����dxA��r��5�j�<)_L�_���SN���" rq����na���%jJ��,֘Lr@��<�[��l�$,�X�@��f���>%�8�������͇����,�!���G�Ri6�zҬ��)�e�X�wmPN�dk��O��}xali����1:�V[��vܾ3����N2E�;�j�9�%�>L�6�b8%Rd#hڶe@/0&�rc-�o�P������'�Uݰ�Q�S�JZ��׬�'}h�����}X
2���;g����g+��H"aD -��ӆp��� ��S�*]V*^���X�s�� Ɲ(C|�#2:s��
64��5ًGsD����Z��@A�``� $-���0��=Y����?�������c�.3		*�'C���NtuP�t"y�|��8����>�!��t�y1�2�ќ��Nǻ�t�)7_7_(��q2a��
��A܃��t��*��I�@�`rr8]���~�F�q. 2�8������\��b=oQ�f)h������|[&��\����4�3g��ڷK�gT�d���,E>�8s�S/�`ף��L6_�N���_Z8.�tżY>D�o'G��	�~�8i4����0���j%�c�Pu0��� "d�KF�m@9�o��=C����K�_�����6����F�4ݼ�z�p�y��^@q�rX�����n�:�f�
`��u%�N#�ߕ�"7Tϗ�-���qP���jJ�3�倭�ЫR�d���D����G��ߍL���[�QラrMi�1�jR�����kr,˜�?J��x�:D!r?ɐ��o����H��-�i�3k���A\f��K���*��,V0�PȯR�#H=�/ئ
'�����ur{�^z|����l�q?7�Φ�L��A�	� �����aI�"����RN��8QU��A�Z�U�(���7�J��S��@< ��0��4y^1�h���o"[��G�sKH�n��dk����kMɎE��9>q���yr"<���W}1?=J��8������@
�0��s���I��n�өe�J50	�|/_�x�1\\�J����8��m���rz)֙C�XBm�nu0��[av��E1s�?q�I`�R⶗�Ē!�nb@0N��(�Dz��l���M7z����}:�������8~j���U��`ph�� VE�'�_Y�n���l�<�ˡ#���w�/�+Ľ:a��i��"g�U�/R'Ȅ��O&���
�,K�F�*ϳ��\d�:[{L?V��	�W~~��.���@�������и��]���MX_�攐�Z �[�0��cv�� �N�h3�(��bb�d[4��Wa�}���NL��(��<(PW�Ċ��9�� j�����0���j7Md�3ҍ/�'K#im�2�����.� ?����f�`.��p�
ɚ�V�>���v��8����E�x ��x	��4�x�2�<�\t�L��6A��:��R��ț��f
{��L����n"��Nü|6�E�1R�� ;�^̊E���ܸ�bFsV�Z]M.�ǘ�0C(B����<Ũ�����a���C*������R�w��00te�J���O�d��r����
랹�:ו�YJ��C���Vkfc�c8��ۨ'*Cv��i�q�W�1po4�R�@�6}S��A���E��|�Q%T<A��5=�|�Å��c�x�f�*�Lόzc���7ߤO����f�A����ӽ*O���]ҵ�݃��.\�V�%}�tS�/��S��n��)Ko5
@�)�r58��\�C�~�z�ӥg����Q������C�n�d��d*O"���"�dKQ5�=�/C@�!L)|q��	��$\��{�_\E
Ê�N�@	_V�3�� �2�#�j����k�A�c�3�AO}��"x�!���i j�8@�a�Z�#�2;X��ߺ��^���ٸ~�'�G��rD�hԤ2+2Q�!�ytSD�H�ࠁY,��^�1��F�B�w�SKj�d����yQ��Q��Pg�Z;�n��y%�uB֤P0� E,�(�N Vc�[c��&/����
g�o[��E�;��L�$iFCQ:�<�ʦǸ��&Q7(�5�U�;V^8?6���i?�{�e��K��>���`z����r[�u����S)�P[��L���g�T\�~ⲭ0�]��֣P�i�F:�FË�q���,q�N�+k���T"��rr�(���`����q�`:Հ(�pf�@�Δ-I��α�s�-��v�oՄ�R����7�j�Y�Ɛ�ɒS�v-�0�#t�7�M *��l��G4S~g�cy�������i�2�/ZHQq��ѓ�x��]�����8��b��z�(���6���<�oC��o	T~��U��qØ��,�>��S�SB�	G� j��֩�8�W,��KFm����(B�c?kн�EG^PV	+H/����Q/g{��g��ͬ�7!�S_+�
?����r���	��D�|И��p_R�ɰ��^&,.�f����Г��i0��/>0 ӈ� ��E}/�=!�������la1�)�m��2,<��Q�䷾
F��%�4�N}<������ �%���E�� �OM̆�Oh��A�䘖e�����Nod7~b��mַ�=ˍR�H
_4�~Lr����zrW�˜�fc���tp�>ETJij� ���4c��8���s$�c�fSy����7u9SB`�6d�������Q�L�88��~��6OTW@k�8����F�q* �݄���o�Gչ�M�::�]R����
�G!%�r�9Uڹ�c�o2*�+-��f'�1c�Y{�f����hc��zƭ��.��ܬ�+���py��3ST��`JE{rHxiǣ{�{S��Q`
@Qu�a��e��I/�Ӻ+ɩ̚m�=j$��ߦ"2��If3ԩ�)ӭ����ME��>�t��+�0G˚R�� e+�sAݫ��8[�f&���]�&�j�a^� ���/��p�����k8lm;�J�MP�9?B��\�8��E1�a =��
z���Z
�4�W�0"�����o\ �h�P�e�9F]^�(r��!%�X�$�R��1z����f.��W
�B��gj~g���Y4So�K=J�ݾ���y���֫�m��9��h;3����
p,���b��j0=��~@К��ʑ�ʇJ�bJ\P�
_dk1�*e��}�D�ɇ��1?,�
o�^��0�,M?g��"\��B���޹�^%^�wbQ�8
��4~�]��kg�3[*.�Bw��QB�ȃ7��"kI�l;-�-{V5r�f� Q�<!����I�V�X3LH����9Z:�c�H<z+5�'�8���-Iq/E��EƷ�ł<���Veя�`�j�E๖?wxW�հ}!P��hY�ﶗ`c��
><�H5�C6��RK�o]�W-��p�a��ip)|�ձw����[OQlL��S����������F���O
�2�ڜ])A�r���'�
�(N��,����̜*+qP(<ߐ��0�0~L�� CGQ�Y�Mux���ļNU�}F˶���X{�1�~���U��9�K�И���*�ټ\k�nd�gl�7Kx�2�ES��)i����4���%J��1��%�C��>�N�'p����i?�A�9��C���w��.�b.:Y~9�3x�n��6l���'��1���T���Z���m�hG�?v�s��ǝ=����ߌ[����j��2�}��Pt���W����W܏��u�4��0��e��8��F�@]��?d{b;��1�,p���LeE�P�BN���^��O���`k-��v������y���QM�z�{!A�LVU�A�I����m�?�F�!��| ����%ܐ���\�A���;c�P$�wHvd�����Eg�Fဝ_~�b�?~�t�FA���`��ҖFJ	�G`�%Y
��X��%���:���_��?"�	h��L�����c���F{àn�մrM;F�M�y�B~����`��IQ瀘��4�OK���n�\y�A�����-���ș��\j��Ք��B�_�
�1.�ɀ'��=�ΜU��HEQ����o}8�vC�lH%�+�_$ws���)��!~B��a�~�|W}U��-��2c�̉"�@�6iD���6���΂�FG�sԜC9�������$
�!��Bw���Z��@�û��b�������C1C��K���`U�谭�2�$Gv�����o����E.�Miз̷�K=-q�Nq�:���zZ1Z����ŖX&(�d�)�����j�#��ue��Ň�/,J���A�H��­�q�h�����=�;��C� �<�hy{r.f&Y>�+�2;(^�-� �����_53l�.m�#~���38��y�Ld�v	j���ɑR��<�Z��� �=��6%vX���
��� �X
��}>�a'K�t���M�h7��R�w�-	�j_���EV3�p��t�qX�؃�b?�t)+p��lfˊ���s�����zZ���qE��(��;:4�3i�m��\�c+�(��}�	
�$��OÐ�DP�6��K�c�C
�#����D�}��BZ��Bܒk={��u�?�x�҇��·�h���]�n稔5d��r,����R�q#�Mg����e�_	6�O~�4H��������l�n1\'H����7bpDB����YIS�"[:jF����x�6�ަ�8�f���Z�����g�g�_�,�M�p��"0d�mYŽ�j�y�y)���s��KF��1hgGk����
Y�����t�	3� 2��m�z=���uk�/6LD<��-�񊼆���/	^�c@�s���
m0*I��6�!93u!�Z�m��?K�U��'�6�Hy��t��m:ht������D�S����Y8H�*��#w���6������Oԩd?�6��uu&A{|�5uKI��0o�pʲ���*z<1�چ'�?R��4PV����7��2�~+����|�� �v��Y�2Pv2yU#�nh���1�8�H���_��l��V�01z���7j���01�8f�jW\��݉O[)�q��P%Tv��]�v�x�����L���&��N+~�O�'@[��o��7�yozyezX��N����O����j���r2��d��ڔn˯��R��V�e�W�N�Dy�f��FjL%t(��^����i�Yۯ�)���[T�f�����Szt�����T4�f�_+��X����y���>�6g
z��\�u��E�%6׼��˰��/�jM����f��.�洬�5V@��a��\?>_1�
.�����\{���wvF"`ps�LkC���F]E�Eb�F�|x^X�H\^��H}b(�ʀČ�%��f��PȜ����<�Żfq7k�Q���\`?W���t�$���E���։u}DbݦYI��cu�x�p�W��8�y�M	��ߗ�_�?���.8�6Y�zշm�@�#�}Y��=F\n)E�
�����:a����G�>��oE�!����PQ��m{YhMFGX+Mw�u6�DQCN�O
��zi:�}��9B�!��<�����P52| 
��l,:��XP�Y8������0:�LL���`xM' ��~�mb$�m>�XƄ��9�>`�V�	��p��fjF�_�;�����H�ʠ�h��F�<f�e��ҿ�� [ J���g9�С��.�Q��K@�q�2Ţy�5��a�a�F�kP��b���H��>y�w2�=�^�!<�J�S)�i��+d͌i�:���p̎3
�Gb��x���8W|>g��_���r?��#4m;N �K!8w�������̎�P�~��;����H������ƌ���d�TT�&$��s�۪����HC"�xu�9�۽�[��|�i�
9�����&C���Է۰$͛�i��3W��[���}�4WVE���cH�O�%Q5r���Q<�ē��=e�b�7�B�h]����ƾ���07g�Nv����5�)V\iv
�Ns8�R�Ӟ1C�t�����Oה��R�%&�s�n���ca[E��A4�>�7웓2���s�e'���rG��b� �By���%�R;�c%h/��)/�����b�(�L��4R9��JQ�Y� ٕZ��B�?`�]�7�b�q��Rw�JF@���x�Ŧ���h/Pl� ���Q�7�:���Ѡ��ܣ�+s�.��&t$�l8b�~p�s�$���切[��e��d��Kr��ڝS1�v�J%�yfv��+�������M��^��2������*9�n�x�
�k��2��)Fc	����JF��������6avD�*��"�36-{�?� L��7#����J�;ޓ�n�K}���A��S�Gm����W����>��`�2���J-L$Jk�r��v�@����8z֞�j�]��,���G9��6�l�ˏٔop�0���>���Ĩ����M��MI?�
ܭ;��/6��̣�8tB�NY4Bs��/n����p��)��K���VZI�yqY[�}�q��x�.�ð�,������o���'@?�w�?M�.��I7����g��v�M-�0��C4Wڮ9_V�����ƀ�b����h��];]3j�P��pCW�����ڣ�'��>>��Uy��I��8>W����pG�����Χ�V+�������:��)zG�Q��)��*+��&d��	 ��a�g�3��a���m���F�\)��4�c��)���s�e�]�#�!�Rk�y4�	�X6W-9C��@�����6�"��E���1���t�����?1;V$����Aq��љw��|B�G��|u/��٭�W�b1��"���1�^R��C��n�\�*�N�{��k�`oAθ9���0�
o�9e�i�o�M��]f.�w��s��P3�3@���x=�{265.F��x�3�kkN9Q5�2M��Gr�'�$��������)ߊ<@D�m(	�U��X*�42ƶ��j�C��d����(�/�X�0n�a�yk4�;��H;
oϲ���ΰR��T��8�	s�Yc��������$�o��2ֻ��1�Ii.�CKB�YhL�V碛ݙe����e���@�h�B��,� 7+�p�%��<�-�!%��R��~6=6;h���2!�V��9��شF?�3�B��<�"�r �t�,-�qg[M�}�A��=Y��ΌKtF�R��ؙ��vYUT�:���aL����o���]�GE��f]��1˗P��:��]��iLג��Ey�2u���S�͉�1oo��攼��i�2����H�J����P�Y#��(�uH*�+�b�"v����x#k뀿Vh����T��[��߅�m���ѳ�|dI�֥��^���QBup<��Y��H<�>���`/G���Yl�嘎t1�>�<�,�~�_���}��o�[�G>��AcU�d����0I��
W�����5�M8��;<���Z� �*y��BJ�(W�%9MXy�v�r;��hƒc�{�sFQ��q;�(�:�+&��V��x_�x�Y���x��:Zd�j��'��)�=&J���s��[����.do=!d�'�Y��޲l�?�R}ӡ��}Ɍ�&uq�"��lr&}Șҟl�1��+���jmgGc)��/	���n!�DĮNv;�{�
]�������9����&Y��=Z7my�D���~2kB�����E���7�3j��p�N�$����Ǟ�\��Ui6u{��@���:a.{�ŭ�M<�T�7���Ze:�?B/�>(ԛ�O��h ���1��j�󦽫�=���EK���0 ʖ��=��s����r�ۜ>_��!��Ⱥ=������ "^pf6`�-]Nfsgf�a[#|�RR�\9!��`,G��L
�i���������[�5�Θmz�TL)��
q�0��0�K|/l~_�j57Jo@�/P�����u��=����GK!?4��tP� <�6x�wo��=��#�d�t��8Y�xdt�8��UV,��1�����E��G���\�Ifw�)�)X��4�9_MC�0�:j�̹��&VR��a�gP��!+Fݒ_�p��l����p�X�=�x�A` ˸8���w3#60�B��΂���$�M��5�;�t�A�ݡz�w%��b�1e�����=,�/�,>^x��ؐ`�n�'h����=�W��ڤ%2(A���������RyY�>">iੴo��3�S�䆥�OI�����/�l���C�o�����x&2R*]��K���9��'W�!Gd}���g�\
��Ab҆�}��<l&{<�\��_�}\�Z�=�2[B��இ�%s�lih���+�����n@����4ޅ���Ng��	^�7�5�*�3Pf?���_LE�V%dQA37�i�,[02fld�Ml�\h�P!Bf�誊��[��y���a}�f~�h�m��	ɇDO{����ϲ�81G��Ҙ�@d3dn~�B�X���E����j�˻�#�������r�*qX��(�j޴xp�� 2�^����X�-�'�������F=�$ca�c��E�_J�^	4I_�R�s��e�bk�_�Å��Cl`U�TE�#�nUҌz���eF�������y�h�튠��m������w��8�		i���7*1���XpN���I����1��M�puT{����y�
�c�)�K<��+����_3�8�^��h�B=�i��7i�I�T�oF�� �"�'�n9�I�G��ZU��/J4&�v(ZL��z���b/~���+oJ�ˊ.�UH ����֫�bP��bN��t�vDУ��dݞ;�e(M��h��(#�Ȁ�<W��+"�����Q�i���ڄ�ʇ��:")0���������&Xw��m>3L���w5Z4��=f��@�NU�h�����k���a�Q�[n�Y�҆'طyM�9��LwS�!��Y,9>���\S~ir�a}�-iv��y�oL�� Q���vly<h�!��d�>���h�A*�A�W���]��T�la8�\$�������O��d�Rq'�jt��v61W�>X�Xě�?�FHs��ޕ�[�S̯11����6��w4�&����ueV�}���"4���1��*�+m�DQ��p7�R�C�H��
�5u_�����! ط���0(�+�U���*;��Ųa��A#���o�ɿ��ݐL�4*���bw(�a8M�І�,�a�g_�t�F%�cl��>g�ʧq�q��u�5�}�(�90SD�G����$=�o�oX}�@�;��_H�n
0l��%gcALd��
��6w_�{�s���f��"2�㩲c`���
,iʀP���I'/j����>���;	r�s�v��$l���C3�R�U�騉�kmo�TI����v�s�8��z���ν�2#��ֺ�L��W��ݮ�S���Z������0>ɃXk!����1~����A�U-� �I�\� EʧP�0$(�­&$t4̸����pU���m�ф_9Ó��)ԯ�����s쭮�H�>�/���jS��j��=�d��Ss%Q{ؑ�(x��2�
�?�-���. +�g�08Ǯ�pm��{�� ��/�j��z�y[�����腦%���.7�����P�?f<�Ca�ѩ�'#R�[*z�i�)�B�����뤆N���dV0�,��zn<]	�g�U�fF4�`�	\��^L����5M����	��?3p'�-�(?�k�K���x�>��7-I�*M�8�=���$��8���_7�F@�8�=q��qq��{@�"1K6X^O�g�i�I��!�lj�E�<��&�G��I�[�[�\0l�{cNW^�ܯQ
3��'2*���/b����4C%��D�f۹B��e��g<�%�x?&�?3z?U�Y ���}���c��w~�B����I ���]��`#Ye1��$�yML8	��������W�k�/
p.d�C��ʋTx��ާk��A�%̇	5����	?#V�=Ҹⱂ1JM
{F�_�/�/(z�;گ�K�L���0zfI�#A`��#�=��{��>�������a��X��;K�K<�\��LxՌWܵ����W�
��k���&�Q�#|~FUHl��J�Z&[�4��X[O��y�l.�œ n�_����i�Ė�m,M��
���^`����5|�:�,=�*���Vs�n�����_K��/���XhW$nS��&��5u���2Bf�s�Ԙ�x<�4�CaO\��V*@W����,��c["&�/e[.��"�����}c�TYt�>��6&�d_ozT��;4���'���Ip�t`*���z$�����>��� �)d�AI�������)O"�ԯDzc���t �e$b�{S|ϓ����n}�7�J������)w*��̙)qYok��vܙs<�E"�]��� }��r���q�xU���WK�Y�Î�p(�x���nR͐M��W�hw�ŀQ�8I�wd(�%#2ylc@��L�.4v��J��
����:F�G����~��eT}�ck�����1'`��b�Dّ��=Eƀ봣���*�	�.g5���I������i�N��JIO�u��͏�� ���2	od�wʽ�� �ܡ�M��m��Kgn�����	8�@��;h�9b���������"�@����28u��ʉ�J���R���u��U�ѡ���S���ǃ�o��O����
_�(w�A�g��Eo�?�5����t*�a*+�C.}���`��6 �tp�f�`�(�%��=�H� ���Sf6B��U�#S_�>�%,�W����:,�]#Zs�u�1�;���$&c�M�	J>ϝ�aj��AfF2`J���6�a"�/�{8�����f����{`���6�������UΑ�rym�����:沚!L>�]ѥ�`+h9@ �<�mXcm�5g��.���/W߬v����D���L�/>u��A��cDV�<�WR`S�VЕQ��H]�ǜ�<��0�����LU�-�ݪ��S��|����=*;���T{�+W{a�A��Q�$�� ��'KKp��C�Z�T��ت����Ma�*��ˬ9�.�y���V�(��Z�{rŤT�4�D�����ʞ �4Ϯ���d�:����$h��+Ҋ(i�����s�K���r��8��a��G�^؀s��t��	s�{ u+C0��'G�w/�({���V\��Hp%\����N٠�	;W��RZ)h*��A�%���<�#iE2Cy/��$��\�w����o9���@�~�:�B���e~�R�Y#�~DP��i������>ڿ���bR�A͂ ����Ƴ8�Y~eh�e!5���j��sq�qU�ĭ0��c}H��
]�,
-�c��Zv�#���0��p7R �K�/K�R��R��I���7d��h��;��^��F�����[)p����g�)�>Y]�*E<E���`��߮��KRY\'iV��|��ox�=�q�m��rr�}��\������tU�{`�qmLÿ٪n����e��lJ�K/r�NW�3L��3���w����� ���+8�8-�bDh�3q�t�Cٴ�:%���$�PT�G�B��_-�{?�r��{�~,$��~�%q-�ު�X�Ra�hL�h��z(����X�X0A��/��|/y[��NM�`K� ��x�	M���Ϩx$Wlpc��]�(�������v��e�/a�\5.�K�k�ʹ9���n�n��2X �O�3��T#�yv�mx^�v4����ɓ���E�������-;Z��`������e����x�4׍ĸYe�qoN%�h�����nٚ�|\P���ѯ7�mPs�'��2�﮲�Gv�$?��j6y��׺|8wV4�	�����م�5�wC������������L�4��:r�}&SE�;h8��ΔP#X����٥-�����kX�ZP�e���_)&e��D��^�E%�d^�XGs���u����F�)���$��>�<k�^�Ja �h����yw�K��~�P���>W����m����,�q仺�mQf�&�r층�E���Ŕ�	���З� �K5ŕ����:Y�.�3�z�2��Ă��k�q�0>��u���Սf�{�p�դp���?.� ꁉ��>���]�kV"@
�w՜�$�j�V'���W[d�k�[�UB`���Ay0�-����q�K��P���-�jL��o���N��^G�b��ENhQt/==�j@�����To�K���4�O<$�tI�����!�4��U)��P�6��G�lvoʜ1�0j�@���BQ�Ŏ\c5�gy��h^Oh�H�wɵ��!�廊G_�bP�%㞣*?���W��iIZ5����3~�W�w�M9����J�p���A�\!b�l�M~1��Y�;*�׭(�2P���qq�{��+Rٙ6EM�3O����
:|��^��'�ۆι/;��(����X�C<_]�w7��g�AX�' �E�L}�A�'}���,�Sɲ��.�7��1֠��v��;��rf�:dg�^�W���nE\�����5d&�̰Y�6!d�5��1{a@�)�Ġ�D45���������ew�6�T/C�{	U��(W��ɗ	�Ϳs�A�G�O���Vcgy:1�b��\׆pK�	ƶ��+�������B6Htͱw���!���k�r^]zj�-����ɑ3��ntw`ΰ� ��j��\!"y/�>I��qM�)�<�(����_�~�6���;�08Xn7Dr�t4��3���y��ez��^�|����;g�gץf�~͒�7��qv\�K\�Wf4,pm�s�/��7N�(S�
�-bo��bQoy�r�����[)�.L��Qrmvk�d�����J�� �1�{��K�T�{��.S�'sc\���/���`�!`�s��S��O7�F�ȗ"�9�(=}�Ϫ�B���}�7#�V !i�+�ŋ�K��?���@s�3���L�v��� `��L��D��A��t�a?��B{V̮n��T)���8��=�h��ۭ���<���T��c���^��֪�쥸.��<�V��M^q�����?���
�IZ�䤆Җq���|�e�8���K�������w��ҝkg�_���*���[+ܴ��N�W픃���=�U �A��`�up�|���K
��S�f���@� 8+�Gn�𠤁#���V)�rOM��8<<���N6O�3�MAj���LD�!T�/�7���X{�*�,��=�J���1K�nsf�6?lɹ�%��#q���&�~��e�$)���*4��N�~q�U��$�̍+	��
t�+W����k��YRN�jb�u(n��'D@���Fb���^�r��g@܆��c�b�h=��ь��<�[��s��)�RJ��?>�Ů����r)8�� �hZI���ͭ7�S��8<4ZQx�X1_?�͉�L�Q�� �P���j��6�e��6g$����#^P#���y�K�R��O�,�v�N����gn
�.z��(�2�3�Ʃ,/�g"��tNR�@�p�������~z��y�ʌ�ܾ��'��:�������-_�CuGZ��F����[���D�,#�kZ��;f�!\"-��q"(���6 ׫�4��P瘵�����"ϓ~�yq�ctTc|:<�W|����������mW<���a��걚�u�)�x&����v�i�h�����U[f�-��	��)�9"�:@�ڀ��L�`��۱G���=������(,���<v�&�K�k�{-��P���F�
E!gS'a%헩=�Gr��YX���\2�������I�(L�����u3Y��>\o {��ƕ��qH���oc:Iɇ~`��iz�n�+�*�rШK�A$',���̣�4���0���:���Hq���(F���wR��d�@��q�Ps��!��3m��Ӛ{'��MwsS��ho�9
,M���vJ"d�7Sc���
��r����M6!�s�b�����1��*�9�h�˯�#��|7-�c5�#�VYd��]K��Z��I�]c=
��z�R�%d�р�v��b|% �WET_��9�>��:<����w�G�L�+<�QaU����{���zzF�g�#��h��p�@�� 5��|c������ev;��ovuF�nr���>(����ן��5�p$K�U�<�B�ɯ�o}c�q�T������}�܈_�|Z9�A�4�G�l��^|�2,a����Dh��&.b�jZ8I�9������k��k�{��߾�y$�����d��Z��4H2�S9��Itz����XIFX����Ǆ�N-��f���0�V>!�f�?F���{����G��lb����=x.^�@
���+�0�5~��F�a
i3s!� Q�iRrZ�IH$�"}��̳�
�S��Ԑw���g�Aq���2���E7���֦)ЉD`f�n7�����`FQ�J_�-�S�U2_�]牎o���<���h�`��F�c��7����f��2V�������k:XJ�OTφ��,Y25�PT�L�ˊ�^}!h�U]7{ ��l:�Y&���N��4���A� �s3EQ?y`�k�(�����)g�kD�){c
�l~NY����J�$j�|��R�w��C�P��4Ki݋3��D��B%IK>8<�����n\��P��a:\�����U~��p�!|�P�*���k�΁��y"�3��������჆CN=���P-��<T��-]���(�������Y(B�H�3M��9�Jzr�����
�
��h�����Fq�[J�]Ϳ �p���0��*49f @)������+D?��?P�p�3��/�
���GMM���V�4]c�=�҈<��oGD9G�;6ڋLd�#��(�(���1a��rC~�)D�Ϯ��{���}"y[H�o�waS(�4#�RJ�a��t*Zb x]h�O��|Ɵ���]JڏMלr��:�8��E���I��*͟���S�٫��_��k���s1A:�λ�o�K[,����F�2���@
�"����LH���'`[�B�V�H�=]>
�ϥ�&6"�wן�Ȩ&���Js�ۯ^�-N�cF 2�]��f�l����$�����}���Q¾5�H�F4DP	�4o(�mS=��f�C=� I�:���׋�kno��=Ϲ\�'������6�b_�TXp6�J����{��rYm����d�-[#}Dn��L�a���NY��Pr�a �3�k�Ol�ճpEf�𻤖z��I����.� ,n�UQ�w�}ҏ��բ����ϴOԕ��օp�D\Oz�Bv{:z��T����R��
a��1��u��0��8G��S��X�\v��T\=_R;��jP������� �վ3Q-6Q����(WEp��D.���X�N�����lYU���7wt��w͢����	)�JVJj��]�W/7s��f����|�d�4��� Y�i�з��kK�{O�xe�C;tyQXE��G<fj��A����(�Kp7tЯ�,靶�i�-�bt*h�zq[���Q7E��>Iêx$a+��/i���ٺ˨d��+x��Q������m�65��lP��tg�;���i�h�?�A:��!�4Q*��L������r�A�`='��T`չ����X|�k��h�a��۴��j-=�r�ds�`�@�|��D�C�D})���>^��P�)���ُj߾�ɨnS�2�#��޳�����%j�C�A_�y���9.��G���g��m���XO�He�<���,�݂���&���px�I�]������?p�ƞF�N֞�r4�]����݆�h:�1�;I��[����A+W.�>��SFp�-�.��@{N
+N���`_D�s�Q�WQ��?��e5	ti� �!�
�[)[8��J��c��h�x�;�Q�y���;	R]�<�����H!E����<�C���Q�����iT�ZLR�������^D��Gϕ����.	�l�* r�D er�]��41	�q�F/� ��7�����>᪤�\��Q�i% 4J�C Ҿ��m�����:�������Ѥ�V����ɘ�����IQ��Pޣb��d�Rp�}���w��̀�)����)�ʕ:�U�3Ɯ�ZK$���Z��1k(m3�^(����XQ���p2�XX������~:C�ĝ��3��Ie~Yɦ�T���g��2
�⻨�-f�`{+�����,���q-�Ա[{e��õbDhm�'�z�EN��
&�
��������U�ׅ�ho��M;�$��A�S��zN�v�Ý��8Z��uZ4�(���i�b�|�Y	j_��E��Q
	,�e����h&�P9#}�;F��� ��d�.s�N����3����ߒP�����(͘���ڬ���L�/Y_���{�9
LZM��)��H��22���K�YS=��B�_�`�\Њ�az�F� p�N}]^��b Q�.$ 	���x6��h����,�c�x:�;�r�t׼C�,h�M��r�~�Q��zfA�
�� *9�.^2��-�6��5m�`�)���\^�~})����~:�=�[���s���]��	�4@��8�Z�x��.���mPA~���K9u�8g��y����*�rȉ� �5$x��U��!��@r�3�3BW�o$?��܌�},���ބoԀ��#�'y�yi�,Ű�����An�b�����4�8k�{l܌�[�}��u�j�hvm��T�H��@�i�9�;�I�`LdAh����{'�&y s��5%��n��bM�w����P�Ģ#f}��jg��`y�dƮ��u�P/�s'Y���}�yT�B��Wo���8���ߚS���)�A�C@z���%��g�(4a��K#É�$�V�4�a�	.l `Nuk�Z��o�o&���H���n^( �Ю�:O65��A�vx����i�WW�?��k�%|no�����YF��qL���q�sU,K����F�Z)�=v���pv3a���F�g��Rڦ� ��!�q�F,	04ޅD1$Z"�W�6k�������4{�v�ͷ�m������ݢx�6 ٸRM��1^>��7�<�&	λ����p�Q���P-E%��l�?M֔�5��vEk�]�th���� #9)����X��2�J�Ե��D)J������+2.�Y��;�Y^�z�*[H�k0�a�a��c�g'�7�����~�r�D�V�І�V�)�����+If`�H��=���v̼av���5��;��ǫw��B�a�Ș@�k���M,(���c*�6�"/���Gf_���El������ c=��I��oo��1�V�d��1��U�u趝�Ra�Ϋ<�V��a���%��ĕXp����t�h�����oѳ�ʂ�Ŭv���F��\�Ce�n��j�L6GDǹ��`�	P��R�m�*�[_�q��8�2O�ܒJiH%E}�����>���Bv�A���}�>yC�{'�eT8ZCy��$k����"����(�>�?0t��^m�ǭ���0��z�o�j�m?�1�6O��~b�ݜn���W�p�|O�� ��"�m��V��_���0~���t�d*4�T`{nkA���KպM�_�����6!|�ũW�?���r��Pb�iP)��$��`���v�v�`�ĶE�J!��o�:�0�4�����oc�rζ�[D��Ɛ/������:#��e1�n�a�A����<dh���t�[�\�w���#'��~f��USu��`u�#��]űe �ϓ�u*6�w�bi�#��U�
�����EU�/d��%�7��fvh�;���bu-��g '+>x�J��ؔ�H,�0������ߟ�kw�ٻxĽ���}#o���ڎV���ԑ�$3lR�o/�$P4Ee]�Qǰ4�g6Xz�pz^�p����9J?���v��^X�E���@%�J��ߋ͸�	=� Y��s_���
0d�����g�{�Ѫ�Y�W�����p��^/��Yh�������G�/��.w�֚!]%y$��K&{���? �v��O�u���"G�fB�{���vY��凐�ꅮ���1.����|kF�hԒ޷�)\��e��Ōv�h���\[3u�ٞ�ʹ�ocS��Scʢ����?Ѕ������H,㜋��qW' i�Z�Vv�dc7�6�1�V��8�����Űs�ĭ�Z I��B����B;���@��f�m�;�Ԍ5����AE߼�l����ӖUbFXΗ@WG_�r�-��w���59S�O�V�������N�ۘ�=,�:����WP�*V�Jj$���=����pɭ�q$�dv��Xb�F7��3 �OERNI�zZ������8��� ����L� �7$@J7y��T�g@W�m�P/�P	JpR��L\8�o�߀��@�p)��22ug��l)�h��=�O��"�|(�+�i��;��	=[�@�>��4�.�-{��F�`��@I���M*�Qu�JGtc+p��Y����LC1��q7����9TlL�kC5�^I}�W|�E������^��G���Q�kl��w�8/��C�`!C�i����J��n�V���~Pa��M��DCx���뷧#%&�}` �XD�u���_��rW��K�'˲m:<�KH;�<������/�'\����~��=�����h�+���6��k!`|mX<�s��T �­�"�*j1�rV��-�³�?�j*f�B{�r:~��`e!��!fg�%g�2�<��p�ȓ�����"d1Ix�����)���jQ���%����"Qe�дWّ��q"�+�?6d��Lpc�`��b��g������1�Et�����5u�L��wkM�n�f}$�bV<�.��m�bP%v��Npr��$ט`�=�\�<Y��U���X�S��FQUD��՗��+�l>����zօ��	���Q�擌lWq��@��!`"j��0�C.D����Ǵn{mI��ɔ`�Mx��@�Β�C�Th���}F��9��V��u�<��&@�s�s��[����]�c'��Aa��+�/==�G&�AQ�W?_�j�3o��JBQs:�����6���BОPE��Ci���:Ld���+8�TCF��g�׀��$�^���/oMw'lX�͐\��^��1����4}�^����h��Dݗ� 0�bk2�E̹^��n�TX�.� p�b �5��!�9���hh�
H����D?G�]B��%� ��V���1�.��-WPto��� M)J�B�Jt���z�J�'����.hǧz~=��KH��;�gVy�Y��?���.vu��L�Sƅi���u�o�l�m<�e�NcҪ[�t.�A��6�K #�u��_�.�#�R�k��k�M1����3�}����Dao�{bD�}˔lF/�>���ԖW�&4��
����8�5�G�('Y� ˙H	p^���\L�}w�l�+�UAsF����'I��a���Ҙ�-�l�E4?����N���҃��c��u.��P}E�6O�.b�Lz�x���(a���l�~�J��D-~�����5s��`~OB'�ߜ	O!���2�x�����d͚;ƭ򹼲E6O���x�Ga?�3׍?�z{���ۼQ�TM�������(����Îz��?Ϥ�֝���\Fb��~OOceF۰�I�r������D	V�ظ�`���J�՞<v𩬠�,#:��� VI)9���y۩)�T$ʳq\�)�=J������ym�
;�GЩ�ZhĄ����X2T�y�Q�S]��z1�l��y�����C���M�)l)?��#��}���¢,��7Y�D'Iѭ~�y��0��H���r���o㔀-�0�d�2�f*c�ջO�1�`k�暌��j]���,���w��5�ț 8h,-؅���B
���A.�f$���/�;x�ר[Y��V/1���,MT<.��q],��sKmn?�y����a�0�nޝ
��Ǘ���*���i�4��hgEr6����#�y;�<L"#%�ה �u�O�#��Ζ��3�6��i�����66�̚��,{��<�8vt�\SWZ'_�N#�D�AYݺ�3��]�o�헼{�yT�̮�mb4S��w	h�I�Z�$��o��G�����x�����'h���1#�J�d���ق����(�Y���|�O|�і~��8�-��F�]�t|��8EH*����WB�F�H���b�Ψ�c��:"�6{؛5��7G�� �V�:)o݉xa2��8KTТ}���Y�	.K������g��l�Y��߽�M����A��4���_���u2�v.�$�y8�Jdl�;�p�k3��oՒG �v�j��Vn�#�ӂ�p�jPd�	,ͫ*�~�8P���Թ�Y�"�=�3�7���DQϸ�,�e�� �ۿ��P����jު���Ua����o��{"tI$?�o�
�|Qa�v��/�����].���[}n��5�|?�{>�k�C��୚#����: Z)��N�?}|W*(�1&�6=�K��o������%�M��f�~����L-G�ac�� �$�d���+�$�ʺn����'�M,�C
{����j�#'�����7��̈́~����p�����ol��{v��Z�\��w��h�p�uo�0=�=a��)�`��w��F�5}-���ո��Ҷ�����D��j�
�9��}��Ғ�	>ڟ��p���=8��ʆ�W�Y�7�F�Qb���l�w { 'i�9q@ۼ��{k��obK��B|t�A�yHA�;�5��p9!��u�2y0HI���KHV��T#`,�@����_��o����x��ɋ��~�gܴ���0�Sͼ=���5�$<�ƮD�{�QG������U��	�$��ϩۮ��@�n�th �X�l�w�įx���-�j^��|1�Ȣ�!'�,C`���뮡��j4��-����E���e�dV����\vE[#�/upҜ�cD_��]R�)YSmT��%L+j??Զ��y���碂w|��'�%��t����+ �����{�H�
@L�Rf7�nI�tO,��ށċ�.��� S&�i6�ڪ�_-���D����ى��J�>zo1]�{�4��Zj��2���jx�(����i��KS�vKlȑ�Y��I㒻�9?�#��[ ���J4�����ڰ��v�,��s�жq].Ns�ȅ����j7i�j��	h�:�d$�
��h����^3��$�N ���S�/1|O��T��~����uY�9��K:fFH�t�xt��pt�PV�N$�	��{v?���Ȼu������r�������HpN�j��:=«��=j�G<l
:H!�� �%��VmƐ�ʍ^��8s��wW,g`w�>Z8C�5�8!Bڲ������:W;o��LS�q9��K��ٶzt��Uq�A6�7���0+�9�Bmtl{7��\<�w�((r�J�}Zޟ��Z¤c�����$�u��L�_>��sć�*6[����֛�����@P���;��\����[4|<A1��x���^j��ֿF>��~�ZU�qb�l�&�t��yy_0Tl,�z���ܔenж�HjV��š�м�|�f���h�������K��^�D���ŝ�Ku��D��x-��[�H]�|�����GD���nD���Q���1!R��m�"{w�>���'��R-Y�˵]�y��|u
�*���}�GS��ޡY1}�O\����`�%��+�|�" �-N�l��c̨�}0Z@��J���:͑%e�u+hF�X��7��Pۂ���2��E��w�����6�[�Z�����_�
,�&X�����}m!�w����`����F�i���q�)q_�8?*���%%�\��CM#D�0���K���B���@�OLɟ�ֿ<�\Y�v���?\v�h��k>Eh�r�����|���K�-z{�C�en�K�̄y7+]VO�~Q�
�����ڼ��e�6?o���PI�A�*��8w���<�ϗ��Dv�[k��E:֤��~����ųKĂ�h8�c+n���`��T/n������%Z�d���;ݒa��!A���Gp$hy?�)��tM;Y}/���q�6�;�&�&FɁ�(�^aC�Į�Ҙ8�uG ~�B�7�7r�s[y�A�>���Md��z�"C����i�
㐖���Z�ҙ��m<��*Yc��ݗI����r%Zw�g��k��ꉌ�'r��h�>�ݾb�����E�:h�`�"��rjFu�D1K�f����2�S�g|n��\�H�ݠ���L�<��,�]���¥|����rk�N!%T~�s��1�uOwh�_k�O�����D�S;Ge4�/�Z�7�BU�rN2;$�����-��,D���wv鄡,	�J�zu�8UXF�4�h����F�&�U�e�����]�꣐��K"�c�O�����L'�������eO+v�َ���C��q����㨎f=͠��H��f��s�Fh��m(aȟreK���E9�/�+�Wl8L����5��	YF��=F��
� �o�%$�j��)����d����a�p|���@ �������3%�,��[��6��֟
�	N�R;VX�@�:�
 �jC�S���8C����e6]���kkݺ�,�?�;$!j��?��0ϛ�7ǯcLuř��qy� Fz��8����;K�N=���'PR�|�r�cV�NX����K��R_�� ��uڢz,�(z����(V����ˊU$QN��R��i�������z�(J�a��W�ӻ��oIۀ���"�:���SڎC�p�HR���Gv'���i�>�q3�T�b���HXg����0q���;?��޶ݪ����Y�H�S'�u���E���dc��o��,�|7��/�6Ɣ��"�"d�,I'��S�d ꘢~ � 믠���_�����G磌Y�aR�ƍ�b?J3rx!�N���b�'���������&_h�@��i�wmB�oa���<�;���!��2}��wp6Z�0C��9�D"Є�~N¹��n�z�/�{��X���Μ/���l5o�g��$?�Q���O�c��3K�)��!�.�'	�=���a�0�)N��r�4�>}�n��o�+k�pP��
�C\2ȷ���-�A2�w�QJMoO��H�~j�F���R��O��Hh�5W@�GLL9��ч�D��4�5r_^�����$K�H�LTK�����OZ����+������\�Q��1I��U�a߅t�7 q+)ൻ$�<���Ԡ�$<VTE�j��]&��9��*���9�Ҕ����2{�6-|�`M* h7� F��{`C�s����QWB��P.�ן�2��$�� ������@��H/��3b����1��.��!��9�d:�-r�)*����??��/��WV�7��)}��#�g��ܶ �c.,P�	C&�0W�
t���!�/��l�eK6��ML���î����j�G�pcb��L��Y�vx;Pv�C�o��Lc:���9I�&e�����Py~_�`�R�#���;�s�G���%q�O�	�N���a*"���E��`=�\2ӛBZ{�k�Ë�=*k��#,��ۜ"����(��I��ϖy���\4���v�C��>�� #�t���15�i�ח��lo)�qaov���z�S2�f��ۧ�x	�Y�x)�]���xw�e/�o����Q%+�`�)����c�6/k�鰸`yb���]ܰ�������N"���S>{���j���+l�.�.Dz#$ܻ�)I�dU�t<��U����.���5���Xrx���l�q�"s^�kr���9\��Ȃ��
�^��,�Oo���/ۗ��*1�,�զ������s�yo��*r��U��3.������ϧ���c�� ��"��Z�&I=I����L�\_PT��M5���l�A�d ���u���#"�q]%�;w׮��	�.�O���%��
@�.��5��� �$�(�֝T��XޜH�}�wh���n�XaI�.M��-	����~�4�M�%g[��m�{�Nn�?Q��*�J�����*0�y΢�lm�UC�Qh ��x�;#Q���N]���G���b%�=��n|"t�!���%��]���+j�v)Dn���c��;��\���0#a�3�=_�d�NϤ��=r\n�Q�Ț�R3:��<�"t�|�s04��R8%����vŬ�('�}q.��Q�;�WW�T���M
7
-m�(�^�O�R���2�G�;���)����Z���:�"8�
�����a��;�J+8��}��v�:��a^�y�uB���bKU�������]�ԝ�{�<�,�-b��Aqr�W=Yw��k福N�!bE�Y���Py<�e$D,��bb~��N�>��r�M����.\����]�24h�Y�x&�̇�B�����?/�%� Ӂ��`z���wW���8�б�W����t�t�-y����6~J�u�W���3�������p&eu�Ki�wJ�X�AT*�?�/��:ȓ�B��H��G�n�LN~�T���b���*��iU�s����%�E���:a�7��R�������)�;�����Ă,i
<!�g���=c\J�1��1UW*�34c����UЧc�s����\qK�?��l��2�s�	�_�~
1T^����6����-
A���_؎�mO��c/� o�9�]�}	���i��yA6�6Im]�N��#Jt����;� �:O�o�P�Ռ�o�[�1��qxE�puw-�'�<*oT�3-��R��o�d?�Ja���h�o�L��Y�^V��C�&�ٕ-i:n�V+CW�P�=�� ����%9�!f��.7�Ϛ���I�L���/N�����1���Եk{<������,F��_���@�-3����τ�xv�%j�إ��mN��U���-� �}h�]��7<h �<7ͬ:Ť5Y��*�F����YH�c�,��FS8o��� �#e_xr�@u��B�ga�]�v�B'�)�i�e��sZ}z���8�ヾ�5���i>��3�_u����_$5<�۹���;0HU��!w��-֝g	�s2����Tl������3t ��xӰ�c�iWԥ�Isj�}����}��1�I�����%-(����q8�2ơ��c"%����B� ��l��V����J�B]Oul@������펽d�)��� ��ˏ�Z�F�Y�Y��-&�_\�I���x�Ʉ[$K�+w��W m�'ͧN�Az�o)�&��$��	ߣ)a�&Ś"�:e���A������:�/��)t�Ϋ_�ICN73�e	��\m��y),���8�uK�{���a6�F�p�n;P[�����Č!7��&\����ܶ�O^�W����v�"e8���hn��%��C�D��"o(���FM1㐿|PO�V�ŏ���`d�������ϦWDD �EK�����!���M��tA%��Qn7l2��>"â�J�%��Ehܒ��ʐ�����ՙ<�>�����6�͂�+��n��&�F���$��3(__�k�&��[�1�"�F:
}7i}%L=��vǊ����Z�<۟U9��ԟ�Jt=S|�B[,=O����ۻf�BJ��i-dUr{����Y��bN ��SS�Lzҷ��|��(�4s���Р>S0�&ը����1 T6'�S暍d�� W��#�Z���Gn̝�\G�
� 4&\}�Q�n��A::,�}���i��,_U�\'����{F ����&F$B�]MB4��U��4��΀�����Շ���d�@�G#�>�1;�;�A'���6c�� ����8ߋ4��!�B!n2���Ա�$H��Ev���&���5ף7�߶5`�:�k���j���|T�A�����q������b_畁�����>�O��I�t�6S���>�ѝ�7jo��MB\�F~
�\o��Cȋ�mz����5�	�^ݞ���fqH���'V�d]�xW�۩}��]<t>����>�����ל�6�gJt�=H�0W$�bm@E�zȍ7\�|�|νw��x��粦$DH�	���ެ����zά����..�|�%ʇ����~A����h�wb*%By���`4$[K�=���n�f���
�h|��	t��ގ����q�͒SI�.��}B}}��F܅ ��������*�l��NE��ɵ�$�2^z�p�7�F1���X	�"E���tE����bV ���H�yԬp��	�=�q�����K�{ɉ�l[A;`<�"�g��i���38��Z���Q�&Q���/����!J@�
�׆�M��&�4K���D[��,d������Q~e6�=��֎�6-� �X0�u�8]� ��I�u��4���n�~C׆�O�K8���p�O]�o?l�"�#�E0�L�s���1���.^�{#Ê���~��|�>�È#KD-*^x��;��#���n��3W����տR�EC�����}��RV� d�d�,z�t?��\n/oY ���p&[���)F{�S\F��3z��r�37Px��C�9JK!�Q��q��*��u�ۗk��ʛ���QV��O���=�XS��n�%�?_k�����yu$4x#�����a�v�¡hl�����ve��
}y�`R.����|�� S���bK"��?%�J�=�M�O�����,�Z���Њ��	Ka��ޓ��]�iC���^��1|D��t��a� W0ĉ�[�͂���{���0az�M�:w���r��Y�l�UL� b �ύr�Ď����|�V�>w�G��~lt�����Y�C>y�0�-ܼ���ipO۵�j�-��6���1E�j3�}z�0�)����D(��9Z��f��]�	NzzbȂ��D��Aqk�#M'�kмz�����UJ���)�S�jݘV������!��q�P���_�|[]�c3��ZC��4	�IE83=���Ž��df�P��"�|��~ �U��	��ї�ڱ5�)��m���U2�ۿ�3�5�b��;����c!p���mX҈�*|.��5MO��N�BiT(��=	,�E@���߰PO_G�AnP��Y���� �.��*7I �W�����2w�b۷c�|�;��iV�s�i��Q�vf��������ha�#ЩX]�m�LC��+R;β��z�coi���^1TuUbli���њ�m���;����L��hY�"%�Na���nT�d[��!Zv}�x6�Y���zT��z_����1}�z���O�RK�����&��I��0o_��%��5Ϳa����[�F����}�p!$t81z����2k���(j5����p�ෘ��"�bƇ.W95��:��l��j4��;E��'ף�`2h�u���Xt��������X��
p^����r�$�rzdW�o)�e[��M�]OXs��7`Y����05O�;���|P�B����~!��� X�ـA8ޤӣ�?c�p�-�<A�2'A����7�]+ _��Y��]��ʰ��ݾbOM�?��ø�4��M�� $�m��*%��Aa]1V��O�0ۢ�����&W":����s�V
/�X��bW��cXSx`��?_fP� ]/���f��Xt�7���nj��֗च�k%��16����D@oՏ_���{�;.����T�z	:��F��� �����.]u=a� �T�U�ׂ3��1�w�!���X���VC��<����.��j���D��
��s�Ky�i@�쏲h��|�q>�ܣ~�����ܸ���X�".e����J�`|�V�HU9��C��<����	�oq�y������#��m;�/	2�B/j:!���7�6�
�f{�5�WB�5 ;���!����֒RT1��@�p���y�g�q��i?���L.����\�lFFAO��@��ː��4Eg�����f�}���<uE�˔��X����Z�R~�(ݮu�
��֘���5S]��ң�m��ZCH�U^��i���,�pG'�i9���!Շ�c��^�:�����rm��:�d�7���k���+<�/:�Q��J���z"�G壠w��	b.77�PW�#<�|��{nU��*��e�g�N�"lց�p�GY� @��y��u���S��qsu��F��˚�]��[����Ṳ�s=�>5P�Ìu��&�D���	��v�f:$R�j~�򽄵��
[��Df7{����z"��ϳc`:�D䮆�0d8ܵ�n��%R<���L�?�h>=�2
8V�15����^s:�V��7�������;�����ɤ�UF�v"����3a����Ud}�%�q�wg�����O�k&i�����l��}�lrDǀA1wYC�Q��H�r�EsLmE ���6�(T꧄�_?5��#�T����I�|����T�.LKwL���g�g�a�X}𚫞g���tH����컉�ً��Kxy�dP�ag��GQo�<��5i� P׾WR/�2�n�6���������J��dK�������(�/�g2�v�}j��!|���A��K4��[T�)ݜ�LM�A�[�mF�w�#@-L����Y��>�%sҦ����K����3�ߒ�ŧ��Dt��'��N���d�ֺ3��؈z>.y�8�W����ZgtD�-8�����RUP�%~#% &v�� <��� ����L���	����E�_���n��a⬂z�1,�Vu��\�s��o��V_)j�k0����>0���ճQ�G���!��?�^y������4�2p"��+D���)���.�6���A�Ps�N�Һ[�^H�'�M��u�c��u��O�x!��G�[��X�z��a\��1lr'#��_~�"Y&8?4+�;�����-[��39�B��҈8<k���PBJ�N�l��L�x��x�N�\;+��;S蜾Ͷ��唊C��¥��N
���6ډ����Zu��ȟ��^tvu rx�QܿJe�}K�?�?vD�YLL��-�Uui�g�\�2ݩaN�!�r� �����L_"�1H䨚��ʰ/�RÀJT�a<O.F�f�)�7|���>�#�L`r�&@hc��iQ{DY�1GP`$��Aͮ�d#���aF-�Zx^K�)�����������󬌳�1����l��~WuX|B�&�;Q���ce�Eɗ���l vW�
���{��mn�?���7��'����ɡq�� ;`���χ��-�9�).�58��"��4m�ɧ늭�ɚh�z/�I���p{��А,�O�s���bS�<�*��r5ͤ%.���u�T_ �,�&aF��m}�����U&�{"ɘ\<��~�쥅L����cz!p��i�2��U�b!���4[.���(�eݸ�k���o��>�g�TP��-o9J�OF���:��� ��b&�����˒,��K�s��"72TR�~`���&�6�������U���	�Zk��g̺(�ߺ4��-��Βܬ!T�ޠ�t�P��6��Ч
����	�T8Ӽ�Ʃk�6���Ǖ���A��"��e'�Vt�b��Ϯh���i\�����^s��@䃪���<_b~�Ns�ua�UdI����u!wN�����0^���J����i�~D�� 8�6��������Ί����ljQހC�&���+ۤ���2�Z�)t�i�����kI�eS�����XW�4"�p~�%0����\�&% �����6�8h'y$���=���v�GS�&�e��r:�f6�1$I��Igfmop'�>��!��ě� P���ë�@�����?e��8�����$�Di=�zɨ���m��&&-��	�W6���œ)�~�s�ך��:i�$ƑQ�L�b��N?�z{_R�&�kܧ����������)�5\w&P��V{S͊9;�As��jmʇ�o]*�tV2Us��p� ��I�S���G��$)��q�=�88��altA��켡����{>�m����W)u���Ba"6yN���|4�޹v��\3v{���(i�C�{%K}Ћ��V� m9qJ�o����!:���0��0&��_?�*�ؔ�����9��*���5b�b���/�zsʳ�b��B���u+�0�B�m�f���6⶯@�4�v�ɓn/���b��5�L�4 ��N��#��wx��>��*#`a��ɅS�����Ao��>���Ʋ�/7�KW�qcp���·�+����`:&#�7�)9�z!:�4�e�>�QM;7q^LW�e���k���Ė#ި����>��{=x�^k
8Cm��4��u������lڎ������g,�|P��Wyݺ��\Z���u����h��%z�s�E<:��k�����L�#�����n�u�aZ��\���4/�>z����R"�8�^xzN����XQ�k�����Ԟ�	�����Z�����3h�r����;�I b�	:z9K�q�k��;O���yR�Lˍ�����x�e�]$�uB�{*i,+�ںy^�������v%F�Z�r��s,2S[���������V�-����x?B�n_���~��N-G����`�[�VkP�wЇ��/0�z~*���&��5Vl ��v��-��K��EB�5�wT�=G+��r �Ks�V��3�3	'B,5�ib��u�s���ڀ�L��|"�ç��
/%l�m��.���݋:zYd����������s�� L<�Ϯ\_@2[�<��uWo&	����I�w[IO�K.�T�ZE�o�V����ϊ���� �3�Oϡf�]���������ʝ3�f�`��~B�(,���t������Җ�����8��o`�Ƣ�Y�=͹�|��!_w���;������,ά���V��.LV����0>������
�*fPeYwh������K�ET�T)Σ��0{oHZ��܍~�S?9�����P[3P�g�0^h=v�$��e_j	�zd�w(�J�y�L�vj�3�B�K��H:_"�j}r6�F��������ʣҋbpk���x�������~����n
���)m�X��!��2c.�r6�?���:��ׇ��f8(<�F-~��3���r��J�Gʊ��_�#�f�|r�xo~�Hņ%�JEaA�Y���׀`!1���B�����[��=y�*����]h�1��r�c�<3��t5^��ƣ1���]R���C�5pߦ3���F���+Π�ⶌ=!��0����]�>�eX���,y�-�4�U-�!0�>��}v�{ gM��7Fڀ�	�o.�j廷��.�8�r�.}Y�����x��i�s�t݌�,��u�y�5]t�����Hb4u���2.���<�n�R��Ў�����>5�7)B.� /lc�s���{��h_��ʐ*���[���:	�Bh?eV����M�\��D�&�R0r*U��δ���A��Z�r�u`��,L1 �SC�[��f	�����r{��$�4�k��p�?K��;�Ӻ��E��&�O�c��D�X&���g��b���?''O�b�c	�����/��抈��`sJ=s���c9�wt��MoFZ�N����z�� �m�������(�I�49�fH=,�UR..�EּD�Wm�۲l���D��g��H�|��F���&��М7����@C��/�N�̐t}�6g#ާZ�q�� q�Ƽw�B�����~�rF��C���t���-Ĵ��)�L��L�ͮ+��� �F���/��_gV����$�Gj�w���ٔv��ׅ:;��Ra0?�n��4+
局��ޡ�«寗��L�D�P�d�Krěq�42h4�����4�KB��z��������j�=E6��$e��l�� �X�8�6A&	!Fb�ֺ�c�����f�
Ȫ��)j?L�j��)RY6p�i
j�jyr��y�� �Ϗx�*6�Cs�Y��b��w&�-M���/N���T���3RҞT�!���G��EI�*��z�fR�n���n�VE�ї*F�^h���_m?R���1�j�� %,�Y�ɺ�+��8~azQڶD�t�4(�9e{#�w��a�P���|U;Jb)�F���Cwm�kZ�@���+Orul��m%M�;�Lq��>���Cba{��~�
�sפ�A������;ۻwi-�j�K�`s�x6b5�h�խ���.%ra���z�<��O(x]H*�[V��'�E�X���/B3���UMU+YNaqm3���͙H��ת47ѧ�9A�� �M��u��\A6�A�4W�t����W ����ʁ�K�gCwH�:N>��
�ɟ�����5G���X��]si������,a�ٿ`Cyᰱ�"�"�u�f�^�E�%(Z���J{���#�(�谍�B���u����z�H�ϲ<I[`mC�'�X�J����o�c���3�\�%�S;e�����^�����[~%v��iΕ=E�]`T���s�D���c%o_Tn�S��nY`�s�#�̋��)��,������ b�.�S���G�yٺ_�N�l�;��.�.�W-�v�����3 �?.���'�f ��3)k8�s$���)���s��O;�B��֏���K��\�p�u�*n�	�!xU;����;�=��8ھ:�ͱ�U��ڲf!9pZ�����r�n/�q��ɠ':��4�����0��򞧢6�,�k<������ɪ:=�U��-��@?�S��_~/��$ce�
��l)G����{�v�3��x��8�-#~��.�J���A�������%�>h�qŃL�`@�=?�S �O�!�1��Z��>O\U6�hO}�lJ�/���-����ݐ�? C��H����޵;}ۥ��m��V�{rO	&� �<��}2d3�������V��#^��t���a��]�boO~H7��Fb��V�x���g��m+ן�sn�ƴ�e�|WW<���z��#l_yII �;uI�����Z��0�'����2��� W^�����<�	[�W�$dn�@./�K�̐�F�g�A"	t/V��9>����n�:�縩�]C�V���;i��[U5GԿ
�,̀]��Q�9,�UP������,z'
P�(2�-��/���SY�}��&T�p4����̜�.��I�a�
u�V񶐔�@�s��r��K�<�][f٩t��>&����ƥ#�ü-wq�W��3.���2��۹sa���M�߁��a�iU��*4R`��Jm�uF2�.���"����aa�4\�"�>`�6q�x �2 �������#oI�ja�ʑ��UEP�|��u^KmH44��;��W��cdm �uH��+s�U&0­ݺ�^CW��z&��)J�1&p�̘�B�&��FoP�cZ��p�@L�dK�vD:*���?���u�պ0w�S1:af6��mP1Y�������t���@�q���6#[q��t�e;��9p�aa��&g܌�4�c�D�,�'C��k��ɣ�eM$�e�!����տR&=����O>���Xf_�fh"�����dL��r(��찇`��nb�A6��D)���v�� A �L6����nQ�,b3����vJ��W{Llo����c���"�A����PL�{��s�Z�>A�� -�9�h�no��5�>b%��U�%��`��F����r��?�>s2\9j�e'}95	l\k��i��n_���b���GX���uiU�S���7�
�j���p;�i���c��q*�HN�<r $u^S�R�N!���U��i�U  �J;!$�@N���@9��t�A,�I�1���(K=l}���\V����$Hr���8���f3:+kd��kK/&km��D(n$�R
��FA�RM���<�Ё>Y���qC��t�g����y��ʱ7����
����L��t~����z�0M{���3	�a1��]D?�nWq��  x��cS��+�an��+Hn:5���3�iŲ���ؤujU��gH��4Fɢ���#ds�X󪕇�Uk�^9y�h1��)UA�|**6�/L���_��ױ��C���~�{��ͻ�����#	�q��~_���$d��;;J%N�
```

**💡 Solution — `images/pic-work-03.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  n�   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  n�mdat 
&e~�2��@A@���WӤ.|��4!u&�� �{� ��b��V=ƛ3��V��a7���!�V�j�����!<���TK~�2���?����i�.�yJd�tN�?y >���������NP�rx=9�24��H�B
 S_M:��=�]1:��Ɓm�>$�z���^��g�A)�*��V��:3�IZ��#T��0z���e�}��"���ί*ψ�.B�١@�bV-�d�b���A��<p6��(ާ�Wn�d_�c@'!S��J?a�5RvE{V��7u��^�(�
cs��^�ыz��i UM4eI��|L�n܍�h�U��͓�a�NыܙB�3���h5U��Q�d�W�UvR[|B�BJHiP�pq�$�,�{�C���HZ�[��V��&��RY8��^^x���|�c��H��o�WO�_�݂�xF�n�Z��]]E�m�)s}B���L�V!Dg��p��xݐz���� D�a_f�orPv"�邪�F��c7���m�����i��OZ`a��J��l����'����c.�s��Q�c�2��'���3Ig u�Ѵ�*SaBN:��:�mL9�0��ݑ�܂�������.3�nGtnk��]�����%4���BX�>C����|B~d5�P�ob�Vv�7�ٶ\N�Ế�s��Y��{��D�pX�w�����q�A\�"&��,S):�K5�n�>js����8�~�x������ǣ�yx7zD�m2��ph�� ��L�w�k&yB�O��y��,�!�P@�Z/���ʻ�;H�4l��C'1ruOr����3�7�d���&Kڄ�Ow���y�Ղ�k�S|��ZKhovC�uJ+�Vڏ�׏B��"AՍ��)ρty|�M���<�/�q<;Q�p ʄ쀑i<��q6ʑ)�|:�m��ËZD�b���p���a����c:K:�N�Yh>f����P��t�����N�7M_@���?������Ƃ�x���6�4�
pb�Ȩ�^��)�(�їVlO�29S����}��#�����Y�,��XQ�$n
f4�@��t�c^vRG�a��(4���z���_�N��[T�_+��/pQ���~k���dJ�f�Z���W&��dl���k��wAB~֋Lͩ�^�#9��>�p[�������%(�T��*�o0�-t�u��E�ʶ���&%
��;��)�|f��d�6�Hp�("h�A���Ƃp�LDJ�M'?��A권��������*�?ٓM��Kؽ�{!�i��ʫ�����ɰ���b1��XsuI7k��H-_T�h�����0d!aˤ�p��Ρ|��j^���SIm��-ų)�)�@W[^e�.j�g�h���Lu��Z!�Jb!>�M�+Y��<C�^��#ǧ��Q)���Z�%�CD5����*Zm���\�!=@8��ڨ����J.��wD��R�r<㞶qHDƘro�:4a��f8����>i p�t�V��ֲ.�N�~'I�*V���A;%��4׊g��a��g�m߁g�	���]Ix/�`O-}�=�-�l��g��:)V6�pS)����FV�Ĕ.`xV,���Y�`4?F��R #$����_8�����>�
z�ug@����Y" Q�3�敖�3�ʏJ���<��&�j��\ ������s��Z�	(Y�+�'�/�u`��ͳj��utd�	�sO����F��갧`t5��4@ �S��w�ݖ��2-W�JT*/�m�����'��{��ġ���/�љ�z��ŷ<˭��3F����6����}���DI�����h'kt���L�R);���B9� #���^O?@?��h�\���k}�a=���3_�:0��\T���]���]x���J����ʰ��+B0��#K�(���+Q�%��{6�lD�"����H^{��kR�YM`x�"��6=.$�G��2j�u�����t�;�p|���(�޴Ku�8fO���ދn�0�?�`��w����o�v^�yӫ��#����`f�2̰����˜��1��v�9М�6xn�B9��;��cud�}�i�������<�pqaN��pA���\a���۽>���^����Fe#�jg�q/L1�k����lls�ّb/��n��:�]�W&.K]*嶊�1�k��V�O���N�<\�th���	�U��ؚ� �%�g�R߮�V�R��M���֦��q��AL����f9�����H�����
U���-�����D$Ώ�Q���7q�)7)B��a���h9��U(��}O���YP�٨�`Δ�(���)�SF�谄@�%Ps�/Izrh�o5�D3��ѳa7�[_iy��vq�_�p��^�]�l{�a)#x���
f��
�F�O`O�$��!gjuY?�Q3ڧW�J^�	Z���#&��:�y-�'A��.��D�^|g���R��f ����C�{���ޕ�?��g�^�}���헎I�b���Sr�-�x	b��ƭ^>���o�n�UDȷ_���.��ܺ�l��'�}%�/ Y뻇}�(Fډ)�BN��8:��l�/��E��3�G�R����Y|/X*.T0A�{�b#_�.�Ћ�ȍ�ȵ���3Qr��,��K$�0�QdR�z�\��&�ܱH�}�Ƨr�
YL:�/=�ba��g2if��)���+i�B���U�rO�O�FJD����
@2�׃q�t`���$*��ʤ^P;�����*d2�.� ���;
�/O��q�uB�U�.ͷ���LBZ.ިR񭹱I� ��{�JK.�E|��������@�W�I B�USPk��*Sg0m7}����ܨ#�/��ba����^ S��I�CC�*���ЯlR�_��G������5�Iw�s4�i�^#�y	��ߗ�]�j$>��O�;=�ui˨2;6��S!YWO�6٨ƹ�~Vq��ɠ\u�:j��%��{�"G@U���&V� ���Я�i�=��P��T���quO&2��t%�պ�#䮆��?ސ-���^\���n���Vh����<��ym8�;�"j�m� �� ��/9�H��v��cL��P+y�������_���o�{!�6Pq�b�?O���X�G];��T�t��C�No�o7�ҿ �'sG�b��>���O�!�h~���P��5Jҧ���֎9��� �l�9ZQP�ul������L����AR��^�-�(4�+�݌�@�ePWRc�Z������X����凪Pʭ�vp��M��wǔ�&�1`�8_�x}�3Iy�<���6����$�/I�_+Q�cI�`��t����ah;P܂
:]��s�fK\�)�|�ҭ�ܚ��ƪ�П����(�����[�I�Cͫ<��AKs�'x��}W���(!�����Z~�Hx?���9�	(�9&��A1s��|r�o� E>L��d��I�Yݗ���D��8���̀����S�N���R�"4yUO��{��i7q���Ya���m[��I�Ω��,k���P�S�t>��ܙ�dL�MY�&@�@��{ӘG�ZͿ��p�0��s3)�_��Zw=���<렽��)�����r
��gWYBxN7�p_�6O���tgn��W����ȡ_��'�BSc�րm:��h����m�ϔ]�%p`�sS
VE/D��廵��Yް�@�{���9���c�m4oa�����v��>xZ7�mz>�� ZU@Wia%��0A�샏�
z�Kϋ�^+8�Bu*Y��N 5��4^� -�����aԟ]�%����&7_�Q��V�a���P�ӹ~����ҁ�HKk9
��]��:%�ؿD�A�6��V���,�V�|�1��$r�����n|�w��M���5/��a�>�H�����h\�z���7���t�B��?> ��y��}0}O�l���u{h�&n��خ8�1�6��Ӧ�h)�nO ^��?L����5k�g]@�;yl��;���r�~T"�m�D5tV��V���k	�����H������H���Oc��M��,��\�f����o�Z%7���O�R5����؜�W!�B���˹�$�ͫucP�^�� ���mv�7�mF7��E1��e�B8yزƅ�J�n:�O}b����;�ܨ��x��AE�3u��v܊�1�X�ؗ��������?%s���#���J�h��>���g/�K7�M�$|���nZt�9����Z��i�]����� x_��xDN��9�����Y=-B�2)L��A�B*FS�ݐÈy�Su�Ŗ|���
�`�H��ÝW&q�VF�\��^���4'��W��K�������Wx^5n�=����7�O�`γ����8�Q%~TF~�i���a8tD������y�|�	c���1�c�%�^g���5���\r��Q��kZ, b_H��8{��0�@�QJ������`�� *�]w���<v�����´ ��	ox�;;z�S�K��)\�[ۅt9�ǌ�X��O���y; A�=GQ�`R��eTK��J?w�X>Jx[Tʆ��|:���ǋ�Z-���DΔ����u����ϝ@SfՕ[������3
2K�5>�WPY[Cᎇ%��^ii9~���,�a�b�I�݁�e|�oc��S(�4M���-�=%�SkB5B�3�\M��ާ�)+������؃n�}�M�i���S-C&�be]f)�N󨷿���e�'c�gP㝯����"��Xʇ��#)���4���d�+ٮMx֐	�r@��To]��hc�
߄����j|o��%)����6'� ���A	<0�~ r�g~��F �������S�7d���;e���R��~k��،"��u�D1�ܼ�D2�W(~&�.,c�p���*�J,=te���}��I�J68�����;Uҁ���m�	r���Q�~��b�a�vƤ]A��O�xh�Ѫ�b�P�]4R�֢O�Р�Hw��K�<{�Z�3D�ɗ�vY�m��o��iH́��lLR/�(u�����o����Nh�S����g"�P݋�r�0��f!��P@�S�*��Ihړ�m�|�I�&�ì��/��g�C6� ߓᗲ�����& ��;wp�d>�B�N��X������o����S�2�������9��-Ǘ����)��j������;o�ǐI+v���
���d"F�ǴZq ꩪ^8�T����&�*�e4�A��59,U��1�7K��S�t���Hn��BaZ[�_�'�~ e�ww�\���)d�L�e�Z�욜��E*�V���O��D�L��X9Y��^ר�|��.��4r4�M�C诞O,̙Q/\����K��+��d$�{s�ffc[�*Xg*�GCkU�/�����r�/�����j���a%F�Mk��5HC�W��U#�2	����}x�+DC�-�i����y6N%9��T�I���QD�����uHc��X$��j(
k�G������,N]Iv�[����i`��4���[
7����`f�t̔mx-��k�3)ǵ>D���u(������uWFo@h,1�%x�R�35��Ʈh)��F�T�1kK�,	#4	�b�op���d����m��#�j�d_���T}g�S��C�/�!TM�<��΄8I��Թ���J�a�\��erg��=>��Z�ӛ鱟���w�vq,t������,�2���$�����"�#W�)�G��钉���If�UD���/�8%�u�o��CwoD*�Ĉ�q֞��0�����<��z�i!=��H����r�����VrJ_j���Ȕ�0f	l�m���k4�%XF�:�m����|v�{X�B��
��?���&!���&X�N�4�����p��(�f @�2pp��c�2Nm܆�H�#k`.�E0�+�Vm�~���g��p�����'I&\}��38�})Y�y$]�cf� ���� !C�y$�8V�S�&c5�t��+RŒh�0�� P�l����]�.ǇҔxĎ��x�g_�6wA΅���<a���o �C�Qq�E�f�~�c��i�1��@��W�O�S��?z�|���w��fq�49�8���}��Rj�
����RƝ�QF�зʙu�GO�}6
������ԕJ����>��!_��, (��W>bo8 
�#����)�%Zaf��P[MBs��y�}^�3��/&)���+/h�����]NBqh���S"ހ��{�������Eە�԰�6p�y��'�ﱶ�)1��ʌ�z ���������C�|�@G(���o���eGR�%����b9yL�ᾋS7�V�&��y���:s>I��☵���c�*�P�<� &��j.�D��pՙϔ�����&����s$�8�\�6���;����ZX�2�]E��ɴ�vP��n�/�5w@@�0�r$Գ��8`J��r���e[��ᕢ�&��9�4���(ğn'��ho�`����gA��g��p���Y�.�?7MU��?�����O;���y��U#$&�e����6�ls)Nk�v8i���.҂) "����&�!�5��.zƮ���0-��:��U�&ғ�-\\39�UBG��]� �u���tj�Lã� "+v	Dx�'�jzbႜ��Ԛ1OIr�Xq�^�p�	,��X:�B8��X�U�K8`Zb�R�l�Zk*�]�	�w^��GN.�����SxIH���1_��X4v�nk�Dqr]�����h@=�L�
�R���8X�s�q�h��XP�V�T��V�#'_�װ˭��R����~��=}�\4�ML@�	�|1Ѽڑ@��)�@��Ǭ��,�0�FRO�ƌ�^%B���~�JH,`z�,מ[~>Qf�XO:w���&=(�2�bQ�hoЃ�=�s;]�HD���F�2 �R��Y2QWiPw'���`�~B�@Ih��Wbza���Ƹ��T�~��.�Ƽ���!w��&�9��*�0���Ę,9�<(�>AD���gi�x�Žx �8`i+%�QЯu=L��%Z���+l.�����
�6B�ˍl��3�͗���u�w�����)������,�LOٲ]k�2�&,q�%>�O�@ã� A�c��r�p�6
���H�gūͤ�ҋ����lGJ�`!?e�4�vu�@%�s�ʑ+�u���ρ�����<�;�~�F�;�Фuq�S�5�= 1J��~��������1�3����4�vYA��	��>     ��dG�ܵ,����cs\��r_s�9Ҥ���7+h8M��Kg��O��93Qp��8��u���b�BE-���bw�7O��J�4]�
�)؟Qvvt���";�:m���3~��c� ��z��MH����-�F�Y���IDmĽ���ܶ΀xQ��c�4 �:o���~Y�|�@��ɥg���0&��&�-בe��I~��/���\~m&�+S;7��O�Kk�@gA�O3���4p��]��.���E�~f����ޠ���V�1e��5RLt���AuZ�� �*0�-��Z�MJB7��+���T�l�v?��Is���7����;���\����P��,b�3c�(O���K��1�� ��Wb�	���/�K�[�P�VI�@v�6�(���O��Çd}��΀�W3z�\Bk!�8�X��eC؈Z�㒷��y��Af�NH��FX��(P3�i���?��ӵÄ�"�+iD�tsm�2Vo� ��H3���2BY�v��И�+�(�>Ġ�-�L��D��hh�H�V�Y��7�4@{�(u�*��XN-9��*�R �����O?�6�kv��D�I��CL4j���)��jS�:٭+:�g�z�7���� �P����%֘`;�g��!�z����Ư�\���P�>u����� �ʬ8M�N�I��PAb��V[4�Afc�����5N��	�ga�4�	?#k���5�:g�X�����H}l����|����%�� 9h�	ɀ�y�(h '����.��� k�u�RSz+��z{"1�����O��^e�ޓ�w�����ͱ�,��c���Ef���
����z��CލUH�˅��W�"7��c���M	ߓ��l�\�JJ3ZYԶ�񠾕�t^b�k@�f�%QI~~� 'ϯ��=��m�(�y���>F�Ŝl��O��(f#uT,��=_���J�I�|e���<�!s�ɍ�eK���LN͂�����+����&�}o5��:ԲCߞD�HgէA��.���qO\=*�۪	Z�i���y(�� ��hⴸ�Z�`7s/� �8�Jl2�H >���{ˢ���_��GWi�s�n�b�	W�����T� ��� m��(R[�Q̮|���F3����.�?��t��������s�b3��^���^�t%����q�}_r(,5�>��~�&�sJ �퀍��,���3��v�B�&2��v��h�N�pRGF�C�NR��9�i���>�v`��E�kWF��ǡ6' H31::�4E4�FŪC	>�$*±{�yi�wg9�r�I��mp����5O���5��b������O{��Ud�]p�5�1�*���[���&��mǋ�^=�}�`B�zV���F��X׃�"�=�ED�S��)%�0P۰0s��Dś#�p����6E	�Wh9�st5ggP{R2��IJс�7��h��l/x"���S0�O��{*�9���C%3��t��E�����ɦO��h	�Uh�v�t�/����c��}�3r����8���
�9�U�U:⮾�����C��M��{?E�B�?%*۰�Rl
����7��=s7�.9\|�-j����1֛����$��lD��B�O�!�P�0�����l���{d?���O�B�S y���@��G]�GW�A1/��ow��$&�	�M�xh�����{�X�"a��~`����M����l{�[�8�r�@C�\�׊�I��!:�Q�a6[:Jk��G8K�Ǩ�6�OHU?<N��!��/���O���!���m5���h�#������Q*�x3+��V���?|�0ܲ����D�HHw_��nu�i`���q�L}�ϫv��ILk �ɳo�d�Rq�^�������àH�ɖ���N�C�ևޖf�Pd�$�m5���)du��_fmtb�J������*ja]\����J�%ɡ[Y�>������|,'�.L �F�G`���Ƿ�ol�QȹИ�<"2����B��C��~�4�=ƍ��0SȢ9~���[<n�Q������#�>��L9Z���K�B���8�
H�}���r� *lSY��+H*ۀ�6��nD������ePV��Na��ݕ�'d3�xuR�`%��_�����i:Y��BA$����F�扈��I�����q� �$M'Q��{q�~:&�P�r�O�:ޓT����(��n��N�������3j����W����x�X�㰗3�0mis��c�h:bqV(b�	}萄�%.���/�9���6ؿ�F��?90V�mI+��;k�����{fY������vs�:@S�I�tSQ��~�,�J��J����љ� ����|�;�N�L‐K�yc���k�osL�0���=����#�W��:#~Wí^��b��Q���N��]:|��s�bc�QR������������@�)&��Y�����z�g�G�-P�#����?m�,M�
�PF򼑆�����=��~QJ�s�Q9�Mz�*5���
N7�����ְ.����+F��L�:-��R�E(�`4%���w�dJ�!���>%[�>�֒�o�8�+���v���H�b���f��K|/�ǅMZ��Į9f"L�Z��K�{��A����4������2Me�������*o+q��ەO�6��y���d��F�3����c "�~&3tz{';���:�	:��5a�ʓ��H����o�!�s����C�0��\kDC�S�*�[�c+���*����}�I	�뗡��=QV��������qa�~=Ǟ�[� ��%�4�*�C2�����+�/zߺ@��H.|X�l���{V�7�>8hrf�h�Ӡ�r-�	o��"jr�\N�بY��T�X�W�{���\�ޅ�x�+z"�]|� h�C�ý��A�Q�X:�('>�|<>��KL��d!{��bə�Y�3ԝ�gIG;]�l��]��E���q�M�
��xi-K��e��/��8�B���oz�?Y~��M��7�y;�k	�|x�&���&�;��Z�z�g�S��� ����m�'Z���/�� \�l�i����#�~UJJ��,Irs�E�]NaJ�DQ��6��e|E�\$I%鈁�#N��]@����2N^��5���_'v82ÞL+���*S@��dCd��Z���E�қj�V�<0�m|kG���|M�
z��g���JE�T����K49M�ꙴ�������p�tLh�N3��G4�� La�.Fv�~�����a�`3�Σ��Hۑ���.����K�H)�-��`m��&!}��"o��l�M��6x=o*�
a�ѧ�I����=)�����&UJh3�V�"�~����}�QiAO��H�P��)� i��v�����d��lj@s_�5�jL��F�9�� ���g��D��h�6���1�=��k��0���y��³)�����/{�.���H�j���)ec�ig�Ґ���C��1j��6�+_� <�_XD�_�#�Y��i��A�e_^Z�N�҈-�K�����6���������z\�3Iie�$4
�-��H�?'�J��'��#�Pp�Y#�U�
�Ba��I;ȽE�_ ��(*�����Dˋs:�pKg�u&{N,�f��9ǋ,��b�r`�~"�0��m�8��9�ZB����gEH�RP��=�ߩ;�j^�	��U>;+'ej��z�W��?�ƪ��TP���ɞ0@���º�[,�i��;4���@��Dd���Ж�RGt5��7\�t%E��h$#��w��f�Ǹy^�=!��H<8���Ŋ���������{�QOT���e�~�[�{�Q��{�(	F]�f:�eR�$��v���:$���6O�a�7x+F%�ڍ��	=?�0d$.�\�?Lt�|�݉�;�,EÏt/�&A�ä�zxU��+3�޶�qL��U^�n��J�S�ٓ�+�i
�=X���gP�ԃ�k�a{��ʪ�TE���<�՞�,%	
7��28C��,���nm��Q��U��!7�&��(͊�x��LO�W������E!�� r&�%a����L�� �J4�:��{�`:�}��#��D N�� :7ׂ{F}`*�`�˛h.zO��z�J	\/D��_��:��i�(ۖ�Q��Zj������7�ԑ;�-D��n^�r-tP�&~Y�u�>�P�������-T��٣;v]�8�0��ș�����D�j��/�hoAH˧[E�[�ա�Ff�a�u<��/z��.���J�/�m�����|d���H��9�����y���ioҒCv����Kw)���e&��@إfY{G�i�鲥�G�n��޽%�e$F�c�wZU��﭅��f;�/�iϹ�/ �ͮ���&Pk=(v����X�`o��5��5���1#�BMO�ߓ�])�l�C��\�7$ 76�]%�)@`{�C$Psg(UbEI^�"��h=K����&1�QS^b��J!rN�p%���j�H�o�S��>���51& ��շ�J� ����~�c�8isQ}t��$�MH���+���Qnt5��B�J���e[ӌ��F�PA���KZ������lv:^92����4�z�(YY)��9��qe;����¤DF��n�J#?�7	���'_�z�:fqTlx.�l	S���4KA�������6��
�H�ؙ><���	q�a+L#�o,�_���ڍX^�����pE�V�㢆S�ހ���	�Z�)�"z���4�M5������x�˕%�S��ךbP��(bX��c��G) j�`��	�2�*�
���A���jO\�L���_-<�,���-���9�}h�]T�-���bFOՑ_i�
U�!z��":�rY����/����Q�a�Rv٪�z)c!�PW�d��걩�%�tx���D��Q:��}�?pV۝I~�8��W�@ܰ�qx���p�� �$�na��-S���E37$�FIfN��x=�vۋm&�g�I�v�'� :�#���=0Q�_��Ү�����B��s��㊂��5me An�w���@�=W����I���.�2Wɴ��i�k]]g ѕ����7��3.ٻKw��SI�ίp�b�������}=M}�<�}��������N�pH�l`�/ĀC��{fm��0O&�	|�:���v��Q,+����o?I�r�V�����<~N_���J�t��a�2�d(#2�@Z)J��f��P��M �k���A��ð84~!�Q���hF���p!{'��E=�T�85	?R�!��9�h�*�7 ��grp����ڟ��dk����!���\f��fΤ�8�Gގ��W����B��G"��y.�&�ڮլJ	ד�{{���{�7�����6Ae��0�יg�L����s�A�����f+)S{��.?�4\���|冨9N��&��?Zk�=  VP>͙r��>��)��P n�����n$(��i4�1��;c}H��$�Y6�|-nu��%d�-e}�/3�ʭ�\�\��U:�Úh�a������3x` �>"[�-����DQ"�qu��>R�|��̍nF�m�NPM�������r����[��_�ʊ,eG��C�h�u����۷3����     
yƎ�ұ�{��g�~C\Tp��x�\8�KM�C�~����
�D�S�����#�����l�=��{��8�b-�B|�e+����CZ��#*r�d�z�?��c9KX����T��{ۖH��9����]�c����P�fv%���9����?�4�V�J�#K�{��56�o����R��J��e�Xs��[S�*@�뽶~����x�޹��n����I�/M�� /k����_K��i�H��DcY��҄۰mb�>L6)l]�t{��׳�N����D��v�1�����]Ms�LaG5��t�M����z0Cnm1�SM�hT��u�ĕt��_&�l��=�P�oO�.N��uM�h �V������nXR�1P�I��?Z�E@\m�+�b4�E���Z�QI��{�1��A��%]yӺ�3�S�9�A9j�i��:���i���	�;(���w�jHă��$�M~BHƊ����L[["x>��ʘĕ0`豟���A�~���u6o_~*�v��S.oG����GJ������{��Ó��� 7�&�/ڞU��!y��
'��[o�%�������K9��k�֦����0ʈ�*�)�}�궧(qGhڀa��ix�S�ߤ蜹�}���(1tA���c�shL� u��w�Y#s�U���-��9��`�m�Z����L�=؝��.�5v��_�g݁�q�⺤�+������,P�J��we]�vV�ds3��T�h}t�jE�/i5�]�zE�M5%����.YXP�`��^<ܷg���PM;�?A>�F��P����w�*���ߙ�<:�E��U��჆3H
>�`�c�L2YUu�]���w��,|�$���jKA�?U����*+��gY��J�%�,�p��n����O*���V��v��fь���?�$.���ȳ�l��X��s�-zϣOn"]���B��/Lo�H�]E�'v�+��?_�I��c��Hh�ƹ|oO��cg轉�_n�b,	>Wɡ�`���l¢�=H��%���#��]�u�d�w/�ŏ��Nj��-��}I?w���e��}��px}ͻ�dA��������0��r�\�g6n����)��eՏ�R�3�jb�Ƣ����k*�����n��JG_6޿nP���{����ͥ�l7��~��t�>M�y�E�����s�2�G�NW�2���G�����tؠ��������4I#On0K����BB
̍Nl����8㟾�awU�;�\�ʸ�N�yH��0�%1�� �{,e��_�P��JE&⯰>d|Q�Ћ^<<|-�h4��}ʄ��������x#��j��L�� �W���;�I���݄��'���6�Z�O���Jcu1b��b�)�����|�)��׿l-��;�G,|<H��|�D��ԋ��
}��Q<�N��@v��D���,�u�F:$o�Du�yu�#F
�������3t�T*���(S��1��5���dGP)ɨ�G�*�\
j�w�|�@1�q�|�xlR�ն���tK������м]I���;�c[�Le���y,�7��ƨ)Y�'uB�k3����~<>��T�G��U/5��A�߳Z��fRDw��:�6�����PG�?1ו�PB�6��(d
ۨ���Зo��ߖ���UDE�Mk�B��:^�[��E�:��0^Gc��\��1A�1�XU�4BoC���Z]��(�g�� ���&��o����Y��4���p�@I��֕�G��S�ƈ�Ta?��T��~a��JU����ocG�{��=��=�c�{w��XߊxV�xK�׿�����2B�OUݡ�z�������RCꩠ=҅��)�
~�>�~�a��;ALj$��ev��x�H��}ƾ�C-�\���ӊ��|Me׍ӌ&(�����(LMuLj^��(d?���ae���Y�� �G$/��k���!9@8#��,e%(��"����~���� ��ǌ����3EL��2�FR���l`Dݬ�4�j�i�5���?��<g��.v����m3��PrX��V}��f���D��Ξ���ze�'���=�����T��W��EB@5
H�2��o�\�� c�
�qH�D����~'A"k�Y��X華����c+���[�y��x�9��Ig�0=���h�%�I�Ͷ[k�$c2�cw�΂r�
ɺg���!ٻK��҃�  !��HT�Xe�Fܝ1S�D�Y\��	q�չ�F z6��?�\�X�����*4��0��^��B�x�<U�g��] <���cz]�0�� �J��x���e�B�i��:a��t�ï�b

���Q�^��$�(C�����Z�p�EҭF�C���l�(�g����ZY(AO���lF��ԇ�i�ԧ�n^�.́�g�+0Ǯv[�4=���-��?�\[�ۃ�䇘(�2�Cd8��e��Ҧ(�&x�;L�����5��N�T���64fFg?>��'v���	ޔ1U�
����\/_��e E�R��@���IN���XF���\�|�N=-I����VW�te�Iք���,�������גR2���./r����u ���t+U��/$P��^A������\�"�:T�h�,�ݡ��(`���ϟQ��m���_�k��X�x{~�Q\��L�s�Ue�� 4�N�28{�l�)�4�C�"�g\��k�����\>���E���ؖ7�:YU�T�Rˊ�Y4�Avn�!,5�k:�k%u�-"C8���:-�iɾx!�.ࣸW�@�6�%�!���~�:�mG���k�B�M2�o�k���P�"������˼��l5	dsW�j���Z�����y rk�,�L<�h��x=�vB���^��ʁ��+h߆��GD������2�_=��'q���~�~�"�R\��A�Cˡ��JcT<�jij��
��ФzJ��<#z����;�.���|�o4N�iz�!1����#�O���g����\L�ɹ2B�<#r�a�`_�cy�38+��@��Қp� UY8���wvQHY���� G"i3Uϱ/��āA8L�@ϻ������a@"��KBd	Y�	��O�٘�g\m���rݟ�c`�{�s�ޒ�s�>�T��R�g)�)��l����,��Q�,a����U��u;��i���YX�;�
�fh�f:`I��$p���q��5,&���$R�[o<ݵ$+��R�Ίlrf/�������i-���ŋZ�45l�qq%﷣G�"+i1�gQ�M��׏=|zny"�E��c׋�-UP8l!��,�����髤Ac��X�E�_�f?(y�mq9��g�q�/��e�E,�t�T����D�s2�ϲ�0�B���'FP��[�$z�
�s���o��i���lW�U��*�RVb2?�����?�Л���ҽDI�iN0���j,�f�!��?4���
>���y������#ء�W�|j��4V�[|��(<���rT ��0ڵip��mQ��(��{��Y��J}jt��N��cnMDrz�4���\E*��#jQ �n]�y���D׸ʍ��L��DK����?&��PMB��~�5z&\���$ר���Q[撨�����)�� 4܎� ��|߄*ޙ����6����������HvT#L���(�M\�E����;�J<�*M��8�z�����,�EK�f��=4�7���cN�M}��_���T+��4�K�^���]cy�@����|C�� )���O�Q��޵}�]�tz��5?a��)�E�(�@�ޟgr-��z�g�>��4oe^�mB���=�I��KT��=��˄˪��7>)U-�Q#���>Y��S�	����6�*Y���`}�O�ð�L@3%��]���v��c���b?��fdM9��yO#�/+eH.�Ke6��T�@EO����>�5�n���C�>��i+*�����L���RP�o�=��y�1R�Za ��{z|D�L%����&���-���a��O�f��~S<��:�;}ǧ�R�-z�5��N�|�6Ʒ"�0�?	��#d���_��lM�%>��O�ȹ��������%�v)��{��%�cz-�n��T�gk��u����É��]e�$(4T��+�7��,8��S�~�<а})U�8;���4�T���"�x(�S�&�o����3�{{0D
Nd{	��(����R�Rm��P~�<Lc�#�ڹK�Y��	�C�pVt�	��,�����hԘeO���I�e�(6g���� q\���K߯r~�^�.mLj��Q�����mV�����Wʷ����P@����,k��y(,�FP>x@����atZxV�gj�C+��VL�L�
�T�#aђg�ߩk���n�L͚w���U{a�#-���T�d�펚�Ͱا�C��I������F|�E��u��yVc���nׂ�R8��%G�F_�����?�,���9pݫ�F�)(�bK�|�(��"F�Hl����� ���r�s�p��뉜�����$�a�1Ԏ��Kس���n7�4�輥��}x[���:�=�e
m���&fZ5��Z��%��ѲP�\�μ�L�CP\G�mو��|�#Q@��ܗ��,���&�� �B&>���E�)����ک�zM�)-�2���fU�-��n/q��Z����aԼ�y�ɣi�p��3DAшQ�c���}@4��)/��ǃ��hMX���g��:g�zҵ���m����-�!݉í�@]d����MH#�C~�D?m�4�
�_�=����b�j�y?���H�ͩ����O$�E�d81��,���\C�!�wr����l�x2�Ib�:�fH	�����L�0�贻�"ݗ)k~�������&W�*&݌�D�B�!���ߤ$�ܭ�m��R_�F�s�y��]/�x�Ḵ��0P9����6aQQ��۳kS�5E�1�N�~�����ȌZ�� �Q��6%K^�揺*��u�@�i��3B��fzn�"��9�a���W	C����hmBI��.�G�[`�wx��~��"4��0@-�#O�̨��E�@�
RJ�7�f|/>���v�=o��� ����R��w��H����^ �=@��ۺcw�33���t�S�<A݂�*����ݠޟ��`��C#��ɤS�����c;������|A[��:�F� C�.�{�R>d���zA��_hK{οH��g��7��!#���.@K�5+t�IJʯn��Z^>Y�}�?�7�A��E.d�w%/�^��"`fq0O����XL���T5�����?�Y_��qd���%k�G@AtA�5�4m�<��y?�q| &M�]%�	*qb�B��is���N~c-�[���2����LY�$�j�<��%a)}A��k���F�0�A-e��q� jo��2R3	��q!�5�[�?���%��+�(4�w���Q(��s]ۤ�u���a�SF�jD]�4����L>[�Gp������3�u��G&.K��\�2HT=?��'�YP33�æc�+��L���U��6�R�7b�'i�/��[�DCA SX53"�`o>&�k��ɖ�4}w1�ϵ�MQ�����6�`��`v���{?y�=���l�������Y^�|T[�;0B??���1�x�V�3	6*B���������=���������^p�Mq���Af�	�����z0u'�N�}/&i>���L}8����+�$��?O+aP��m��}"����i��"������W�u���}<.�/�� #�p�6%���r�F1Rt	p�&A²/�S>��3d����a�D#,���*��$�",D-TOaSI?���`�"��"tKi:���0d�����z
r�TZ�E���NiC��YT�Q_��h�O'��<V@#��0Ӏ���#�#�Hl�By��"�lU]�"@B -�w�,�\�OA�� 2q�A�=�a��g�[he�g�*�Ӟ�ԍW�"�NU�Fe�kU�Ƽ�nc�i/�d:]	�w\^�Xp'V���_>z���=IM�q�#n^�s��nj�IX�Z���Q��I�^Ag\űQ����R��Tbc��r�q}?�V��h�C���
���R�5�/�z�3�#ܧ��q��pw��6���?��Mg��yE��p��ܢ9�f�f8/|�b��3V�(���}*&��Փ�D��Gr7u���#뗉6'R���wYV��g��,O����Z!����2�D�0N�l)u��&L�� ~˲��I��i���V���;9f2�c��Jk�SR� ���p��j��,k�O��'*!�U�~��ڿ�4�v��:����x�=UMWV�H��ź�'�E��'�EF�ed��]=i]���:\���Q��a�a0��ī$�8�a�N��$=^L���S�6[��W21��5��U��'��+3Gi1�ۢ��M�j{M�o�D�d��r�ups�t���ͧ���ɂ�y��U�SvZEi�Q ���r������̼�;$ܳݩ�w��p�Ȍ�M�׾Q,��ZN6Y�(պA�Nޗ��1�gg9�Cx&P�>Y��g��'�w���+9G!��\�)�͊��V�%_�[f󼾰��'���d�{j ���!�۴wK�I1�$A���>G.�c0�ϋ6�����,^���#��9=�#X0��OH��X�4g��>�We�?_�3���p��=w�b<�vc]J�L+U�~��0P|�my�H�Z��I�1�CdC82����\���g��]�!_�(W�\)�����X�e�:�,�-� ?��.#ǈx��-;��uIb��Qv;��W t4z�`�q�x�gw����[e�$`� �@��yG�à:u{i��0�K�&��tA��2Q�9��4�Q�V���{���O�z��I91��۾W�F���
~P��{��G��ѵ[�(�w��Ef=��+��\|*����K���m+�M�縆7�ك��ͧ^?O�;;9�ޕ6��e�X������ڵ]�3O��g__	��n�T�'�p�.��_�#s�k �����Wf����O뼘��c����<r���ۧ�o��1���ez���͠�>.Mo�A�ȤH/h������lތ�vQ/�<�3�K���mB�]�������'�#�@w�Y2���6�JCyKђ$ɔ�����L'9��*�L�`}�M��k͔.`�`��o��`���5_���iL�
���j�-�
�X�e@���/�F��<�x�D�0�C.��i��1h���C�Ū��79�2[��B�rL�\����B�%&��Dho�M�l��bb
MX��![u��N�AA��D�;φ62����h+Z����������R��/���D���;�����Y���ŏ�fd��z�b�k��&�]kӸ	���Jō\�%Go�)CO�%�v���H�Py)$�r�w8T.�h����_C���L�3�Pmef?��m�E(���SW������T��H5��CG;�>b��t���`� �����Ǵ�����51��f����\-��ږ�[�[ӿ�N��v ��B�޳rx����'��������H� �E/�t5x����񦩆�*�ދR�3���j�'�j��,�Z�ܷ{)�S�u�/��.�(�!�0�dFz�TS}1�+�|�|��l��,|�������=t�uׯk���D��̟��e��$f�׶L�s&���i-=�κ���K?�ƒQs����eجUVu����Ag��4��F��y>(��[*m1`���N�9�D��p���C�~��b��}�������_OʄĈ%0�pq��7Y��v�)>szO�o�(�5#�=��b�^�A�f��jw}�_��6nU��1Fs���xUۄ�Z��V��;<9�&��!'G����"#4�T�W��~`��<堷�
�:�6b�.P"�F���qO�ޥ��1��`�ӽG��[�+���g����!����f�����\�dP��_,�����1һ�h�K�1�6b��K�T#�������ܯ-G�"=�L�w�ao�p$D/�!I]�<��j��\C6/R���� P(&� ����TNހ�'�Mb�L�9ˠ��Ŷ�s�C�=�������B����A��H���3���p���ݵ�%ik�۸�(6�6��}qX::΃��uN��D��l�����M���&D��c��sϗD��n�{�f���x�dL��>���L>m8�� +�5,��b4�K����Bj�J��Mf<�-|l�mk�[|��B�RoV9�h3B��^�6:�l�OP9���?Ā��%���I�p~cyz��:�햺k������me��G��{��Pm�_���Mo�����b�]�����,
���&�=��+-ɌE.�
�0�O��A"K�:��󦱥�ll ��P��O�K�̞bz������)E}B�ۡ ����D��*��l
����ZZ�c�c��a�9F��%�?�))�#����B&����+6\u��r������N!��@_b�t#<z�]������6�ʯex/\2;����XZ_����%�±e|2��u-��ׄ����9��oE����Kt/ڟ�L��۷!�i�[����#�
d#5=tHV�EZ�]~���
.�e٢`ҭ�1Cʢr�����&�H�;l�3������r�Q�-c��m/)�9��q��K�l���Ƞ0�X�f�q)��Ί�j�X�%�'����UK,��q���`%6s"g���ܼ�Lr;D>�����y�3�E+ �����
��dZ��3 �=q��a� լj^���7nK��;�Aj��q����ƥdg:��c�a�<��K�y����8��퀃�(�?v�pc��Gl�l�[�b(�I k�K�u��q}���?���L^��n:;��s��_ɘ�#S5��h�$tK�S	%(*,V�k�迆��(�Z6�i���EZ��g Y�
p�sԘ9���D �SR�v�X��� x0��l�_�|�*��1�f"]DC��rA�1�DUf�r���s���w�����@��#��d
�(��ϐ8a�pva�aܝ��p	)sZ~�
��2��.�(ž1i�8"�l"ݒ}=�O�� ����E��1� j��&��!f�	.(�F���a )�"���O٩�p���Q�^��4d��V�$�
>����fYu",,��uЋw�����z���xƇ�9��B��w|N�0�F�<߿�3zY2�ʚX��
������K�dF�K\�����ڔױ"�].��w21�u��tNp4�'{����p� �g�_'���(;���� ��N���U�$�������cO'��av���DQ\��c��Ǵ�̾����O�h�_aX��t*���UelQ�x�B������#Ts�1�}�9jF�$������vꃼ`�� 7����"���xv�k5��qju�L���#&:f2���,�ʺwU���ju �.�U�<&n*`�T`>�������L��I̳�W<[Q��{� ��<�'��zÞ�Vy�e.�e�a�A�V"/Ԅ`���� ���+�c0�b�ܘ�]��_Td�&á�K�;�@�B`��J9��G�p�SLb?[w�ġ����PW�=�hI/�X�ڟ�*~ב�g�غ�g�m8\t6T��a�s"��?7��t �\2��\o��ti/��ձ���>����g��[~�m����5W�󶬝�!0Be�р	E��+�A�~�$X}�����vF�؝��I�b�MB��f���1�2D�{�8%�l0W���*��Cz��;��!��\}C�.�eW��� P�پ,�eS"�IT���s��Ҍ8���}��?�ȥ��M���D��+WVo��$��F���$?����U��"�h��$db#�����\�^T{�E7G�=��Uz6x�O�{����΋��k|��u�{�I}K�i�(lzOb�Ϩ|&�-zY�«�-��"�|&�/���y��Z鿭=!����J�xa!c�-<e��q����e7�&�0�����I��h�P�|���V�N�ք��!����,9�+ӑe:�Gh�[�;.�m�r�0�L�'�b{|��������́n#� I`��i����M� �d7JZ=�B<�\dLc4!�L�D��'8��"�v1ȃ{��k���) ���Z_�e�\`�
v�u V#(m��!��,�xy�⛜h����#e�v�$�T
��5[at�f)y��ρ��]%��a�P�t=�YPT��a���
�{�_�!8H=.�%!3�4'�䝍���}4n.��.�`�B$~s|r�D�x5��HK�Ω|i"������?_��=��o��?��4j#�{5e��K�0}�8 �I���K<R��)��e�\ !�7����gJ��j{1��=`H6 ��a�^8t���*~`����J �$��r���4�����t4��M]v�$>k(i*N|���Am�R7��bPt����j��(63u,����h�	��C�Am2R���J��k�7���4w+�����;��v`w����~g���֗�Ic�|�r��X�\h�h����ּ:�U8#n
����7�3�3w�֕����������S"�a��/@��I�^�n���aH��0���|�5��ԟ��T��KV���4�Gf ������pbXB�n��	"�TA�L�$m�f,x��W><���Z�c��{r��Y`����L���X[E��lb\=E`���h��O�>B���ar���Ҙy$��,7WU?�oNW�f��U@�%�G�Iû� ���� 3����Y�+Җ����"��_��p�s�EHf����{�7~�b�L��ݺ,K�qԕcU@tT�9A���i�MA��_��3B^ٓ���^��(G�$Q�sKC�r�p89Y�@��*��ċ������O�^҈�[�X�$f���3Mڂ�l6	��#b����^�Q���1�1�s��DͭL�T]�b�J5�.���|ݼL�w^���aU�{�^'�`Z�Dp�t��g���W�	B��b���~M
,U��J:bf� �E 	����=�u�|�_m@6�Ճ�0) �Y�œ�m$+�b��d�P��e�/�6h�JF�C�A.D�!>1�����������$c��ŭ����빰R��B�p)2����w?~Ţ�����}�+;�ԏ�*���8�V����y��NRg�<=k�C���m��,�� �G��fg�;;Ժ#�{�}''�q:�NP������2� �Ec?�L<�+����T0�(���Rؕ&d��/��o�VD�E�v�>V�|��yp.�e(��Zl�y�/p5�ܓ$q�B�{�C��Um�݁�z��/�񜎻���f=�����������'V��|��g����}gJ��g������2y��S��r�@N�`ѓ����ow���K,q�	�٣}�cn��x��YX�Rl�2�ړ���t��ī}�	2����F����J���ᘵb��]������(���e~�.�L�K�E�>��@`#�$%��2@ִͮ��+D��A����<L�9@ 8�@w��6Y����ՊC�G�B�(sz�:�dy�A�:J��ȸU�� N`�\��@��Dq��=�BF��ƻ��Q�̋.�DD)z�`�k8��m#]�v`9��aO�A�
vޝ�#���X�-�h4-���ߖx��閉�E-x8�"�;��7�&I�*����W�+ѿc��K7����)�{q��U0�Q���MV���l����āΆ��_����hK�����(�ң�\�z5���䋗�1���׻$2 �;
V,1���ўo}Ӧ��E[GNʥIOD�+-��u�'o�)� "��P� ��5���UW�pN�
��Z(,�㍳(Wh�iR8��8�\Q&N�G@I�V�6������7�R�]�|`��7^����W�	�=<ʿ�I�P�6Tc�e(Y܊itHc�DlU	Q|��7���;��;�d�vwT&^,P�9s�&�]�Y�gd�\2.�e����
/���G���&|E�Yp�Zη���R#��I��
G�@��
��jBL�����J�����w���T:f1_�n	������;"��@;�����h��;g�B�PT�OÎ8z����\�\��Ş'� n!p��7��`/���P��>~62��e�2�w<W����;�Q�P�5��o�)�&9����E�����_�m\��Y�C �C�R;����\(��`I�M	RQ�|�50{� �S�Ϭ�'���@�
U���,W gHV?��XXs��lҩ�2��)�3����fl�2N�p��ȱ�n�.=?0*������N4��Q��"�!?ּ�V�eA�:��<-�g��H�f1x����$�H|�'�ΓE����5ހ����zȲ0��x#���^�Y��6+�:5C�q�P���o-��u*�������U�iťҔ�߳���<E�*�V3���Pp5 �9���ƻ���CR?4�[�"�`��4�8J�`ŸH����;ԕ��׸+O3I�$LO�_�4��X*
W���t�����C�?7A	h��`5���c����0'$�b���l��_<y5L�y���b��'Ϡ��p�/�ޘ;tI�9#nto�:�C��g�e�לhb)�wz�"����	_2�E����/���:��wX�B-����G��iۙ�-�>VM�VHR��� *�E���az2��A��Ҥ\{ �Qh�S^�H�(S6λ�Ϫ���B��,�̆�>�F^*�d�X*������g#��8a1ڄ��_�_l��}�1/���گg��G�diE�D��U�t������u��?�&�$�����[�����l�Zn��3��ll���%������'OC��-� 	�T�_��V�8�k�Z*���k<�'P� ��)���=-�Ym����5Y�-"u��b6�QՊ� �Q��T��/�VВk���K$�� �VLA��P���H�BO�:��n�#��0�jM��?��KVB���CB����[e�{��al_�1�'�"�S���W�������{��2V�]F��a�w�m����~ʣ+�XNf#]�&͐��I��Y�LQ�k���ě=��]�2�"���"�J�,����[�e��mz�I�ù���r)��T��c��j�P�{F��r��!s�2��Tsم]��yV�C\3�2�3���)X�n��y8q�$C�,8� <u�Pq!��rKy�p�u������Lv�����&$q��Tg�Lw3@'�2�pjIQ ���o���p���J�R	՟%&[�s����BIX�\Y���o�!uqߌۦ���?kz�V�0�I|EŹ�\�;��]��獕&z���s��4�����Em62���0.��+�X��1u�� ��ԍ�k�[�J�=��X��/�7�&�%��f(L�Y��N�#Z���u��[��#��̃9�*���1��\���rr��p��e��n8@Φٽ��x������6|�a�=���.-"@w��w7�x�n!+tgq*,UL&����ow��g���-�M�Nষ�._�hg�E�@)7��7��
���*d�7�EzJ^���ܻ��܁��ė�U�����LQ��A���/.�u�a�������7�<��pB�΄�)�5DPw_��*j�ҥ�9��-S�����KwDy���k���=���uZ������M���[T���[cx#�p��5��^ )�MMn<���4���d�\W�Nդ@�	`N�O�: ��5�O"[�a�]�b�}�kO���※��M��e�I)����QH���.��jhC�7-3>�0$�H��"�"{�!ð�p�#w>�E��?
��颲E�-��6O�6w����,H3���fA%0��l��ZU���Rp��|�D9�U�����[�t�%�;�b��U��ܤ�d�D���Q7��(]8/��fW��Ѓ�aJx��l�T{��=��)����6鮦�z��5
��6*̭ы1��>�fOUC��Rn�(j|E��Kbooyً�L��;�ߕ�!�'�a ��ît���A�j���Qq�dlU]���HE����0��V���z�A��x�����#��Y���q&�	T���f�*B\@���5J�E�[��Oe�:'�M��̳���>�E.�� QQ���
a���pN}��ῃަ�f��V�[S��Ax���	��� ��1��2�	�t�j+��֤��;�'�--0�L�~�;��Ż^X��������W~����F�7l/٦4qK�zn������ELą��l�u*��/fʍȌ��8�#�3 v��I<��5�7�bBB��H�N�m���(���7�-~�LD-�J��kzp5�++���b��v=|qP�c�TKޏ���dU�� E�?Z�@�&�H=\�j����W�C�����Ċ1E�1
�Ϛ�Dh��	�,JJ�C�e���`�Ss������$�h<����A��=�F\;��h�A�U1W&^��F���z� �Zp!���㷣EvV����1��{���{�N�5�D�mB�����/"%=�l�pXc�d�0����COï�/S�JeC^*,�-��g��\(����^�����ƛF�N�S��_dcDq�)t,�w+!��3VJ��`�����(/]5��TD
OT1��ұřt�}HڍI��?kER8yD� �����c�1� xgQ�� s��-�g�i;�j@ܗ�vGӋkd:J�^\2�kR�C[��'4��Y@c�+aN�C���$�xۣ��ls����8x��8�F���8��s�.qa>���m��]���QG&e�
```

**💡 Solution — `images/pic-article-01.jpg`**

```
    ftypavif    avifmif1miafMA1B  meta       !hdlr        pict                pitm        iloc    D        D  p�   (iinf        infe      av01Color   �iprp  {ipco   ispe      X  �   pixi       av1C�   0colrprof  $appl   mntrRGB XYZ � 
    9acspAPPL    APPL                  ��     �-appl��g�F�K�Dn�u�                               
desc   �   ecprt  d   #wtpt  �   rXYZ  �   gXYZ  �   bXYZ  �   rTRC  �    chad  �   ,bTRC  �    gTRC  �    desc       Display P3                                                                                  text    Copyright Apple Inc., 2015  XYZ       �Q    �XYZ       ��  =�����XYZ       J�  �7  
�XYZ       (8    ȹpara        ff  �  P  �  	�sf32     B  ����&  �  ����������  �  �n   colrnclx   �   ipma        �  p�mdat 
&e~�2��@A@�X~p��:��M=e������GĞ�����n �-�e|�f�Q�f����K�s�}�dw��C'��~!��e|����;}UI���q�u�EW�	�ӂ�s��42���4�����ٿ1'C��@����z�{�D7z+�̊S���v�qA��*@EՏl@��B,r`�����F��1�i9���(�<����=�d��偛7m'�_Tt"�3��o��rH0�r�oj=:p�tȫnL6�:�+vdV���O�m�pE���-v��u����	�o����_��4oRdy8�ҷ��{|����`��j��"��׵�+�}/V���Ñ|��M��Pҵ���ދ	�K�*D����R���; ����[`�vb(?}6�[G������*9��
�0,;����82�{ƚu�s�#3P{���s~�X�/X�Yw�Ϧ��5Z��� # ���W��Œ@.K�<�zFJ��ϑy�_ ����� ��������#ŀ3�6������5��Rs<R�����8���M��)H§y~��Pv$��:�d�1pm(��H]���@�����-4���7.��H��M�<���&9��c�)�J��_�iv\�rr�]������aw���]^N4j���`�T'"�C����"����L���,�@�FD��|G9�x~�k��~��{y�_5_�lEǂ8���p��K0ݏ
���P�I�i�w���K�R�W{C��X!j%{v���u��p�p�r0�Qo�������`m��� FÜߙ�E4�?v��
 �`�|���\���}y�Үs`kJ� ypΣ7�������27����#��ɕ�^���3r"0���Ne6Ɗ���k�@�Ur�����aw'W���@% ���| �UT�rI���O}�EU#����ر�
eyU�z� ��R�j�����}���,��h�������W�i�������[��t�ͰxL�>:��Ra	�d!��e<M�P϶ޠn�Q���̋Q��`n�
���y����LM�vT>p�"/��%�g�z��C�#ؠ��Ty�EK-`�.��}�:��*�4�\_!�}e�pQ>���" Fx���H�̓�a�i��r��b
^ҁG�
�q�.-��peV�_��	E�V�(�b���k
 l���!!s�<J�L}m��0^ГzQ����RR���~�%}I��_��iP@�b�4���@�ã�,c�a=�cnSO!�:�6����pWa��8;�����"���*��
P s�{}��K�~�-���m�gNwldѧ��$Ժ��pms4�r�@�%����*���rj��Ee�G�P�QZ˵�Z�H�x��/y�w a}.'�Q��=�i���0�&�y]֕x>	��ClR��/&3�k AD����=L��Ik���l�p�]x^2��gf�1�07�#�'�EU��Q��j�x��4�ȵt���k���hp3�/H���j3\��6�b�|�T�ϒ�l-u��*Dֵ��G�������`U�	}a�ϛ�Q��#����֟�}f$T�n��Hy����H��o��e<�KH2)P�%8j��SmK�`�y��������'!,�4�6ڑ�2��x�0�wF:zhD��f��Jj�
�!�4-85��,#�c�ǫ�ܜ+A����B�&|AA}2" �d�� �S������yܘ ����`�ԡ�>��a�a��c0�N�yi�B]�m��*�v7M˚�1��!��2��w�����4xcUE���n����_��M��-��f�+�пb#p\!#�������%�� _������r�=R!�cq٢V��)�}ml���V�
���	n�oCI��ͳ�-��q�z�n*Ԯ�z��]��� �� ��,�tJ�#���_<1�%؆8�-W�lmr/ "��:Xz�����>.�2�D�TT�8jԆ��H��`����ܝ����R� ��h�s^��;g��[���i�(��
a��0����0_t_�[���3#��"puJ��4������j��fb��Y>�9Բ��r�Aڑ�=����9�0�fL�@=��� �����c��]uԝpJy�����>��$dXI4�T��ϟ�,E�������-��U�Z����dR=���2��^���P?�=�֩X��i�+7�r
��k�����EU�"ow��:zS�Vb��bl�e�qb�A ��RL8��(gd�6N�#w��N4�(X��#��($a���p g���>�0V3�C�Z_����o���?r�(y�G�e������?�}<�wb��/����am��:՜-~>KU�B���"��~ӘE���h��~2�u ¡���ߖ¹����o���Ũ'C;	����g��Q�D`~�izS�e���b��1����Q�h�}-��oOhI���i!e#/[�U��际��V�a�����ɣ������D����"B�K����$���z���T&��a�'|V����h� XW�C� Cp�x�\6.bFX���ZAl���1�Я���w2.y�%d1�uz��x���nTK�Ǫ�M�Nqm���;b�x�~��=�j���G�����ld$��V35�Qy�]ji����5�w�u4ݼ �p�t,K4*���m����t?ګCx@�|gW� �����a�I���x����ܹ��t&���$M��R�XbJ���z�!�{c�f�$-#��������� �ɲt��Q�� ����tC2(���h�|T���y
J��j �a|
�6\�NBg��ca"�	x5�w#��r���d�ch�k ��)�������Ձ�����&��k#Q3��@�WR�W�+8}Y>����Tg�.�P)���g��M�;G�&�P��2�o�N��~���ߖ�������O�,�.r��ɽm\_�Ұ�Mѳv���[���ʗc��MG�-���� �j�Ɏ����9�;��?f;(Q&�6E'x�F�]I��GP�F��|��|��Ħ ��A4K`K������3�|n#~,R�v��P��C>/z�\�o��]�KJSּ�<B�\"�s(�s��y|S������0��/��'�B��c|�����A��C��T�z��PQǨq��xJF=����ej����j+���s�QW#w���E�3*Q���m޸&H��~�霄V �6��]�)E�梁<�c����	�.X�%w_'�����l��6@ ��B#���J����OЃ�&����?��6R�����ۇ%H��"$�KQ��D�� 6���{��%}=�Θ�^W��B��JNo�a�#B=G�oHr��h�q��-n.������������L�Je�|�:'�FB�{ӯ�0��R�O�۷�
��HmĞQ�/I�m�2�wKN�J�����|A�3T=N�J˓�<"f�6M�Z[��y��:|����d���b�#���� $d�R�=� ѭ6nW%�Gl=9Hv�b�ˍ�͌�H�i=� ���QL�����u6蔯�(2�����F|��y*��`wY�m}N���!+}t,��V�>6�<��Ҟp�Ob����ŧTJ���Y٩��62hmztd�7� ��A�d"��T��|��y6�&pz�R�,
r�����/�����<BK���%W+�cq�E�A�)P$�~��㽪�u�D����� "�3/n2Le%LѤ�M�::�ه`���jY�{����+�%��	I����~�8�N0i��q+��J�WOe[�2�ִ!��S�
��^z�͓���טa��O^�?w�~�����7P��r�QM\���{��qJ~(ܓ���z�}NY����ma����A;�����d��%���rg'3F�V���ր߀.FF`�J� _h�����go�\/N�g�ր.�)�!�!R������4�03��w�#L���]b�����Jnc������,BR䍺׏�ZVm�a�A���mY&�(�Y�t:0]ƺdf��U��yO�/`��ڏ>pRO�&~�1���#��-y�q�~l��N�~�K?*�a��}d�?X`u-$�au��T��pK M�����4�3W�K1Μ\Ԁ~�/����d�L�#1d�d��k>1�$�/�896�/�^�_ �`��>h:G�K���.����D���V�TZ��߱RI4�n�[M#��KՓ�@�~�g�f��T.����r� +�&�u{�1�ސʵ̦34嘨�������)�b���K��7�<}wE�y;D<7�zM���.�"�G���P�zf�	D�pS��j��H�n���:��W�/���ɞ�(�)~�$�����Ș��oJ\�,!���8B�!��7���w,�.}��Z���x��'(�~&"@M�< ����!I�s;_�Zx�g��@P���&	D��n|I׍&�CO��P�[#,��cGb]�ЎJaW:�m6Z1�^�G�V`EoԫVt�6��-�o%�6H�zή��AW���7q��w͇�¥���R�����K	�B�v�m��Te�D�_� N�F��`�M���}��˥S
��BH�8���n4]|�cjɐM��a?a�9sr�l��LsK�Q׷o.�͠J�GmU	�;����=ٌ
�6c�<�}�A\ګ�7��Q�C�.��uvL]nlՏ�2�UplȒg<��x���v���=1�
,��:��m}��g��D���r�op�ݙ<��=��r@[c��aN\v�ehA������IT�f��<I�Y~�YN|����%�PEV?�OxJ�-���y�\�2�������笉��1�s��]�z|�k��{�a��@�A��3e�oS�Yx� �;KT@<w�[��M��8����K����Ukl��1�b�^:)B3�@�X�M�b��_��[����a��F���as�Vü�\,���kq��F��2������8������� ���>�f�A���뾹L�ŋ= �|�D��97%�����P�u;g�ވa�e(F@Ȏ�/�[�h�2��2�y���9N6�GؖaA�f��u�h��z���z|;����BN�.�nL{�xET0���P�}�}1�(bFv�G�������E�`���i��������~;rIc�}�2�r��*^*��¯&�_>E���x���7����x�,�;e���T��FmϜ$M4d!�A�f�Wh���zF�P���>��1�"�?���2���uD�b�;`�`�j��S�NC�Z*A�%^�B�BKx��.��sk�0� ���u�ȅw��Szɓa]��v��zbf���;����U
yã#�>��Y��>)?�Лd���']�Z�7y���XBn�� �M�
L7̤�MH��|�~7g�6��D�����۫�"��^�lbWP��	�E�O��<��C2�q~��9܅�xW�}�υ��HLy^B�ɑ���d-�Q���)b#9M����ߎ��pTʣ�ή�F*��~�`E��������q`Vc (�&"�A��H�R���}fH+sI�vn��h�xv%�?�nk���{��Vʷw�Mq[E"�}a�y&�6�6PW���^�F�����e���s���x��jaR�;��6b�8a#�݉�.��[t<�O���͆cN9�e�&����nf��k�~��a�o6� �z�sg�ݴRM�'=p&�(��Kܜ���\��Qˌ�?C�{s���>�w(�e�kW.~ݼ�n���s$o��[�u�ii�6޴���k�Ohz@��:��t�2�V�����Ph��s2����X����R�`q��Z�H��h�[6��S��y��\�"W:�g{إs`�ʇ�r}�='�?��R!�E�I����3<������8js�^��A{X�p��D�՝�H��8^�c4��!�Ͷ�0�@�Gbչ [,Ǭ�8n���ly)c+aM�m|�Pt��4�Us6^��[r�e�s����KW6`��0�3��((�e<�"�|�(��I���b��X����X�Tp�`��C��S�C�]�B�ي�zL��+�9�Ȉ��8?'��T����ŻUg����`����A!�?�U��6/���� �U�� E��_�Z�N�%��h۰nUPDڒ=��皇�b7�._V�P�b8n�Oz�t�ږ>�|z�M��cHRg��pO4c���	��8�~fcۧCӛ8d��f'�mT#d�	�x�}����.M,Յ~B�0:���~{(�(�Z�1�I��q5^(�xz�i������Vn�p�UtJ��<p�LC�)ޛ3B�t�@��(���m61��d0�cPa�D[�*��Hǝ��>n�AՊC�����`��nՉ�j������)�		p�}�-ց�Az��+���͂V:�7���º?mB���y�x�k����I���lC%��/r ~�C���_T2p��	J���%б)��������˧����W�Q�zB#����Z@�O�m���i�\������U��=�8��߽�3�q�}��8��� H��1-Y�oI>Q���f��r{%�5Lᦍ��T���D�6�U�����;�ܭ��LA�FΥ H���؍Hv�֙�pdAw֤���!Η�O��wBH7��A��Y��?�sl��$o[��s�$�x�R��{��J��p�B�K�a.�k��N�����0m����#+�X��E,�4�8����3��:H潑�/��O�R	]����U�-��-T�A0�h��ld^rz�b�8�`���]<)�4�z�����3��A�ob�g�q��k������d\�0>����2ʧ��]-�k�;�*j+d2�L�v�Ř!��J ���g>
S���%���j��i�V�R>oblU���3�@��\k�&Y�?�~p5�}h�IW���S�s���mR�l��j���.֊c���
g\�~�]Ft~�k"K����wb���SW��;���鼕�ݻn"�)�I?=�R)__���\����ɟ2C�'C������H�[������qsO�C�����ī���U��{�!%4�	mb����i��
,v�fR.�=Uʽ��-3}f�G�������;*��p`�f")�>xj$���}?՜z�<�������
��p��A�>I�0�Jyd�tW	��;Ӄ1�|:SF!��s��lq��\������][�$�Ǌ�J��3���l���яh̫NP�!rI�W�I��"����C奔�<1`l��!j�y�w��]��'%�B~J��c;ݎ���K :o	kKV���+�~��F�'m,���X
=O7J�3�����?}P7:�iZ�&�z�GW�o�}�w��LK:�@���v�G�8Q�-�!���,��F�+��,��s�����$�t�Ƈ)Mm��IAJW]6��t4�)�������`����)�
��T]�	�c����+m��8���y+������vN���ڭ���4�T�W���U!�X�#)�z��}�*�p5�)��s���neiZ-��G��@��}{�DʍPMH���lA�f�Q��EK��x���(��N��/Z:ģ�ݩ�71y���kF�U$�Xak4�4����dhD�F�^Ʊl�[x�F|c7v��徦�Œʵ	{�e�_�v� ��K��j����/�z5+��#���}!�8X��ʁ�_Rr%�^�R�E��t���`6���m�=V��|嘞�AܿeEgGk��3������;�eEd���R�$Г�ةk�5��g��>�#Q;;&���k!)RaB����s:�ե*���G����Ѧ��M���IAWכ�P�!��Q(�6�o�<r��f����5�c�]��J;i���N-���7�m�*̬��^��+9�M,�N���%��?MY0{Sw;i���謜s�r�x^�Tv��ċ�����,˙�OQ {wݡ(�HY�́��5�a�|9���X�J9eY�m�Lw�e�S5�rr�Qr�M�dޣ~�"g+tw5���A���ʤ/L�|	��:mY|��l�V2-,��.�y�.Ba���/�V'��(��ۗ�|��0S�	�R�Ͽ���+WO|�8��CF������w���4�I78��0]�_��ZP{��vUL]ʽ��)��)V�<k�G(X�G�Y��3(g��55#�pӄcdyyR��d���7�%m7�^ű�
1U��j�KBpS����S��/T'����ZC��O���x.�F?|�����r�'c���t$T*\��[��+f,�Ϯ����j<V�-�pM�J���w��#D��T��tv���I,Wi�K��'�22���U��¶.P��Q'��GR�T�sW#���lR�����f%�#0>^� �Pg9O?	���6h:+���(�%� �43*	�d����Z�rk����T�����
Ù�D���������b��ʒ|[�{�BI�3-�ð䆜�ۙ����}���{� ��ޑ����c��@�� ��j'���q�eB�A92b�E"gx;溙��|<u3l�bˠ�F����RX�!�`���Vt����M���R
�&�?u*��xW[�{���W����oaf�6`v���\+l�%�2N^�@�4�Qˬ=^���/A���O9����I(���_�ի'� "m��wg�E!�m�?�q�+o�b	��N�u$QS=�,с�VTѨz֣���\�}�VK��O�=��~T�O�S3�c"c���d�/�s�*Ǐ�N�{Bh
�m5/%�����r���9T �QɗBO=�9��W���)��$�8}$�yͥ{Rm��ߝ��gɚ���[��?�6�D@���g�}O�1��F����Nr��'���D��F]|��A�._ ��P�U��V<*��a�S��[I]\��I�Wߴ峙&�u����(����,&��{�c���j1D�|�8���2�:�r��*
@�sݟ�jU� ʣ��v� ��^=�
Tnc9�-�sg�h������F�蜕L$�x����:;�uB�G�/>#��F�P�?�1OέD�� �߅�	d�PrQA���!������߭iP������e��{(PDOw���a��1̗+d<��d~�s$��d ꠔJG���R�ʙUR��:�l��ٜ	T"�b~C f��Y��FiYl�� W~�O�^����;[�v�0 ��&<q��3�NI?����_�F�=Ѣǈ=T�E|x�L��c�?�U��ѕ�{D��7�n���깯�l{��ZW���-'��z�+	1�M��VT���^nO>��a�6�Y�͓���s�&�A1S�P-�U�__�8]�Ŧ��R��K~���b��~�2r���b��Q]�8G��bbf�S}pޣ�+#�te�B�L�:�|t��L�][�,ڌ@��b �u;��@ƙ�A �~�Ͽ*�AX����T[�J�X����|�C�.F�#��i�Nl&�����o���w��l�?V��J�auJ=� @�v<��2�qc��k�������=�ׅ��Iω�g�j��%������v�&��~O>Zw%?;�/����lZ}j�������yr�W��\���ܝ�I��e�_)侃�[l�B.^L��
�k��ۮ3�X �n���	V��(���2b�KE����H8�ƉTSi1遶$}G�Q��f���*�X�g��Q��v7�u"��It�>`��'^��2Nod�I��T��C�X��Yi����t;aV��"o噭���$T�Ex��0�'C�J���/w����hAo�#�����і������H�e�SZ[<�O��^`�Ґ'�Ų+z錎�N�y>��C0m��:��`�m���^(�vG���^���zP���ƋHP�ޯ�P�AtL
/kp�a� ;�ʓ�a���2-'8�Ԇ�B֏�h����AyI{�t�.��r�Hfz<�r��
U�:�0�$߸��T���~�a[M`���l�}]����j�o��=���l'�ZB�����!��4�}��G���|��<�+@n8�鐛����r�:u���Z�6��!���=��+��o���z4S�t�� b���GQ��ٵ#�X�@�z��@-�2z�3(x���F�]J�Uo��:�����u����M�x�L�,W`Ƙ���s��.�I=oFb�[}�P��ۖr%�8����%��M�Z��hf;�э|H��b�ʉ~� B����${� ����O$�O��3K93(�X�oA��9n�i,��4����*��L����,a���uS4}�ZgѸM������;��͟d$��2����yo�\S�(�~��_S�Z�5x�#ƛ����������՘�W,fu?�JwU�8D���2-�@Ȝ�x��f�T�ϴ�x9��?>C���r��'_�Z�Q�&{C�J���ظ�mR�F��.U���7�ȓ�q���d�A���F�4~p0B9%σ�g�%���.eQ>���(@�+����OG;�"X�.c��|O ��$�K���j�6s������YYqڸ8k�kz�'�u���L��CLQ.)<��L�7�V/8�?8c��Cs�D����l|��V�1�P�\y�ٵ���hC�� O�wc���NE ɷM�@��9���I�g�NM��>��(I�e�q7wBx����5�X�Fd�GL�-�
M�v�>�3)�v�r+�?mrl~B�+��e�N�3��I�Vyl�|*Mr�2��߆��`d�:L*8�U�hx��4H��t<�kbw��oP�GMz��h�}��m������M���'��\*�d�x��Uw���v���\�,�y&.�wP@�uv�fBϫ=��W4N
�W�'c�͕���ܐ�EC��>o0�_�A���)w�	��.)��5om5�(Q���Vk���L96g�N"������g6�3�!�+7�h
Ù�9!X���8<Js��jHxzD��a^)�Y�5�	b�98ge��1#BN��lx�e)zB�l9����LfUI�������5��Q6E�!1���bu�L�����٢���{�#
t�m��<qd�~,˵�sR�n � ���=>��.�t��»�F-@(���9����{E9Kz�gp����IjD3���R���/�Ȍt��������w������=����^����T� '�;� O�4(#�Lss6^
��Ɉ?'�Tׁ�-~Ƹu�F^@弰U��l�rI�"�$����!��s\!n�w؏�^�C��	n�%�%&���];�\[� �
?�_�%eB�P�;��4t�m�6��	L�N.��p$b$��~�$�v����mR�-͍ct7E|�ϦwҴD{��C��+�W��t~�� �((X��l��~�<�/�*�>wԻ�C��F��+�.{��SjS/�*�Dv��+.H��s��:¡����
�0p*�&X��(/���?�t��I�\w�D	�B����K�"y�X���2tea�H'�����,]߃���p����\q�)���LB˺��u�l��d���Q�Z��=�,>�X20�:��oC��Kc�"꬧E`����˝z&��0���ȍ�\7/??v�=7��w���z��@4H��[4\�o��QO��S�U�My�	�k���!��;�HMS~�cn',�MZ٧�� ��D+�I����fz�X����Ų��_�k8��1n��5_`}]��B��t׃%.�I�˯Et����@3[c�TJi����$��8.Ƞ��f�4�pCT�A�@!@��=�Τ}F*�$�o�q�cI���Y��ܲA���#W�W7Vq��Fa>3.`쭁���P}j�&���Ԩ}��^�l]FK��~���Ic��R�N��A(�C� �dA���1j@D}V�Ӟ�Y4��U���Q3z8�2��i��*y�h�_�{"����R��!70�Jf�+�3_
M��0���:����W�?���ij!c͙u�2�iau8�	ݑ^�m'Wu�n#��5��L�:���f����S�(� Һ����1� %j��&�9"Y�g9��s(��WU6:�ؗ��)SǘW��_��_�(�-v"������fkioo!��
~ZOVP�Q�(�x����M�"y^w�M^ڎX�`�-�b��5���p������&�b�`}��)�<����ܺ�O�
�	H��)%�����\��ƙF*R�w��4���SPs�֝����a4�,'����r��jS�v�.��w�>�{��H��4W�<S�U����/�N�]�Y��c�k��Y��k�N�:��4�E��sȫ
.\P�+큎w %4���������YQ�#��Ģ�Y����������HX�o��ſ,.¥��<&�f* ��J���P4�1{P�]Z���ɽ���lSt�֫�<�(���<�U���K�eg�J��IsN�lhI��@4;$�����Vsԧ�'�y1W��P��\����NL&���sZLM�0���R��0�MI��6���3Uɤ��)�_�Z4�t��yK0��E���g����$&�U�f�����B����9�D��h�q���(��#G&�DJ��G_�7�%��vYyʫԒ���E�]���>��מL)�j��Al�a5���x�{��A��D|/k3�K�uT���WT���Zv������υ�IcG���i&+�{��k_�KP�7���	 ;Bb�������M@sd��'Jw�F�#dn��#�Q@���x1t�󎜗�/ z\����W麕����[��h%�X��@�:q��7a��=��v/Ww
�P����߻1k��㙣�ٌM����I���E��p��v�� �{/�n��ӣ��.X�Vb�W��̧>�I�Ҥ=� �`C:bw��	x_����7R���J�ڹaW�=B��Gә[���C�7��묀�@��nmo�cB��c�Q���׿k吵KM��%y�~��qj�b%`�YB��kCi�߃�z�2��=�?i'|ډ��B�Nt����Ӝ	����D�)��Ȯ�������o���uI��3M}�s>��"�7wB��ͭ���>ڡ����@�0B�Tn#�f/=����ď�bg��Q��\�:^�h�%�Im,�.;�^�`��\�t�V�0o�6���i�SD7\�¿;l$�Uy���W�"J��rƶ�����oቱ4�з��M�8��"��t�t1��$�0Z۰�5q��&5�=�����ڥ%.s����曓6!n��1	�v���Hk�P\�7�OZ�Zn�"���zc�'�<Zt�σ�"H�S��֔~��}YӇ�d}�`"j�rS�q������~����8�M�gK����j�B���C�Y�3���gvm�HqM����<�}�d���rv����2��(j|Ϝ(;&�n���V����ܬ�k4u�%��QF�Kz���+	d�rc<������k׵7�ݝݬ�������7ꬩ���)[r�a��w�U�ɯk6�/.�-��/��xxx(��h�����Y%���#�KBg ���5��,5���.����.&��.f�	K5=�A����\���C�K�i��=�grM.$F���7>�:�̧����_Ą@Y����C�TH���@R2��EU�L�(�ō�TQ0�-ɟ�1:��7����<�	T구Y�a��ˇ�z���Q���	�?����|'|��䡦�5c������q�"Kڬ>|p�iL/W0c�C��j��jHf�����q��1�<�N��<�.9����I���o\TKϺ*�Q˙�WIMZ���y���1�!YȖh�9:��m��OZ@ڍmi�	QR�&�l�����(�_q�左���\~�/LZq��|kRE���.A�[�v�Ϥvpl7*��o�t�%��v���T㔕ay�@ \���B���Mܐh��/l9��������h5"\�*ݧ] �&��	ƣ���x��Of�?�L#&JtN:B���O�?�Rt�5�q�Mf��H�OoC_]����T31θ��U�el"�ջ�7'��Yȷ�Ě7���N�h�v��9����d�G�6�����ZP��1���*�J��$e,��:�&��^�����t��n�6t�B[��]���|Nҁ@����`�%?�hw�ת$L�/ClRrk�rF�����x��s�୷�7���`QK�����ᚖq�w���Hb��P��<����.����<q1��UY�~� �"�:YQܼ�A.����l�sI%��R@���)������dW��"����^�� �c������FkK�9�� ߡ�a{6>��X0B����n̚nf���T�h����]��;V2�l���\���܇Aw`ul=r$i�r���r}��) R��i#;�a�=���磥m�	(��wn��83Ѩ���P�K3?�p]"�yL�5Mܛ���D´7F�B�FLc��i`���g�fH3G� ��G��sB�W(OBt
X2=�4�F���e48$CNݕ��!����`v��h=L���fep�>~.�'�ƬF6#�!�f��~N�K��a"��!�4���u@�]�\�����5�Ŗ�IMI=d}��>��M�PO7��;dz�ǧ~��V3�!���̀�{��C��`g�1�X�d\j�]m�������2v^b���.���0=O�&���1H��s��dhW����CY��K�7mP�S6.�0��瑊p{�n���&��x�~������I����n�9G_!%(Q,���f,���=��'O�R�?�~�b����ӗ'A!��]6W牜������(���G�<�_;���J�#��{����!Pmo$WU�ֲg��8�D�&�J kɬ3kbgZ�n����^��F~ё���}2��Qd��N|���H�O�}�8����P�&��e�2�<�"3[�;��Z��z�*9U��$�Md�2��n���� �A�}7i������FTFF��&�uz���_�W����1�X?�޳��r��~pe`�!)�@$Cѻ��T���[�ߏ�7l�i=�L$:'��D"=�Ǎ����G^E3S��="}��e��.셝���'�����C�������Wf��k)%�i5e��6�c��-��;�F���X�n���{�uAd��Ly=���͡��I#��r��0�3��܀U��-�á�Z��P8�R2�F��(�Q@^�Z�"�f��SDN8�gJ<�A�u_��c+s�mD^l�����bR�H��[ܿ6���#�\AT��Z���y����r��k�Y� EYd�k�����*�<����&�rgָN��M�����*B^�j���&  a/X?��pjxYn���ɻ�U�F!w�q�Ԗ��@�x�[> ��y>�	I�(ݡ=__�*�O&Ñ���ѿN�jo�
�{IU�	o�C���9��jڔx�]�#��D�H@��^:��W�\���]��S�|l���<f��}��׽$)ԨX��8d%�P���s'�Ł��溺�H�?*&�N�Bɟ�W5W;��2���.s���e1������{�|��:f�P_}2�Ϩ?7�8��
@B�9����&���o���������bbR�s���y]z�%a7ệ,����s�K�D���s�,�nm�m�ӻ�k	�z�Z1E�t�rp�K�v,'lI�4l�fhZ���{���4�E�2�ucd��`x�!t?! ��T��%C���4@��(I+����VO�R��/���봌š�iY]���߻*�vN�BE�=n�y���p8�R�Q�{�1d�]ߵΣG����O�*+��9�?�c�py�cr[9����SEF7j��\�Z��u?���~��}2��d�ŋ��P%�=I����ô�脈"3�����[^{�D!~�!3�|:�������9!�T]ڼ�9I�5��O2�&B$n	���D�(v-8��Bi/�7cӒWB�3[C��WJ~[���.�6k�ְ������;����gv@#"&�D�%���=��*������M��b;W���U����zX��;���ך���ABu['UhgR_�)��E��H+'�M%W�,��L���7#]2]^�f����f�EZ%g�B���R������v�[%> ­2�����4�����g@X���U�i�B��m�MOݞPs,9��sk��'��C(D�!?=nɱFae,�!(F��9b�:�	"�ң�7�K�8*	�c��\��f�F(�E���q��2��<��l�#�R�TIX}v|s��nTl�S�_[`��i�ȡ��u������
b2���1�d����z���"��C��A��OW�Wq/%�a�HՄ����ߪr���"���
Ֆ��y{��%N{�ù�=S�sKhV��G�����R�~�� .1����^��.�*��L��̔��z���_��fp9�`�z��d�jyD~9�_�^�;;*l4������r�e�f���o��V�g�UGǗ��aL�z$��a`����,8�B[�VS�W��yz]���j�\�Jސ���u,R9z1���o�������4AM/��S���}@�D���¢�zmb��Kx.�J� �����i86�]T���qm�R��f��V�u�F�����_�H�J=͍ǰ��b�1	i��#z��tJ�.k�BҜF�K��B�r+�8E�� ��N�X�y���	Ц���"�P�������Z �(�*-(�#�ѳ�����+!niδT�$�$�C���_��VG1�����A5��RO�X�y��wi4U��9���� U���9���~����`�n���o��8���.B|.�uz뺣s����QŜ�_P-���"2v8
��0[��9T8�;(Y:��Q�3n!�%�v�xھMp�):��� �9b�f�t'���>?��� ��)�2�"`���,O3����9P2j�	f
���*?̤�Y]+���߭d��u���s��XT�q͍h»���7�#%[c�SV��AV��S�x'@x"���<��qH�,�u�]#�+呲Dә^G�v�٘ŗ]g*�����Y�=s���fP��A`c��1s�`�D����S��ZI��� rB�cp��o�N���Ќ����s�P�q�>�:��S�ܣ��Pb�4�*b�3_��^A�k���7�ͦFBf"u*�\,��ؓ5�6�X�ym�����V����^��:�� ojC��m|�-05F��J���P��m�/�Z�%��
�<�hO�#=C%˝dJ?������r�����i����;Ư��
F�P�+"�x���s�ѽ+�e���J�֣pƗ�>��tp�'�*��'n�8b`���EQ��=���3be6o���˄�[��n\^FEr�m��}�S����(e3�7�`9����o7z6(������r~�j<;B�3�,�9I�@�D�A'��@�OCqG魗P���hO~8�b f�BE-%��L�0�Dt�Us^HD���_�P�1�����M.9V.}���02@$Q!��o�T6o��T�
K_hH=r�f?�k���+���r��Q��G1�qƾ } ���C؅����X�)�t��(&�U�~��o�qwl-a����
�1�!�������Փ*�"��d��2/S|�ƪ������'*E��>��t�Р���a�N|(��|<Q�6���M«@��]�v����y������
yN^Q<!�/4���rG��[f�2w�?˳ݍ1[9R>6}
.w���+yx���,����.���:L�Sb�w=:����p����1��ψ\qh���i��b̘vܳ6eJ�O'�������:>n���
��/ʀ�(�=��(i��8E�F1f qR��H�����sa6d/�?T@ДC����!�3�^F҉Ċ���ٖ�n���52%ז��!p�lӐ�a��K@����K��Ή[D��bsf��;�V3��6,�@����*�<8�����u�T�2}y��n�<��~�gt;c ey��4�����2�k.��Js2.�a�}��*�u�����MP܄hEJQ.���^ &˪�?����"V��y!��D�fNfQ����g���;	�"z^Nd�1n��}�	+�'�O�F�1�h��^�~*w%y���F�tJ�9���T�J���*)<-wPi�g:c�$6��Ÿ<hM�p9���.��x>dǾm%L)r�o/��$�h�~�C�x���Kt5�$��H�W>������2��"#E<%�1����G�h��g50 �J�C����n�ƭWu���B��܉S2ACW�Ǽ�?���)-y�~+ �x��{��ڱ��B$�.ړ(J�BG�z�y����|�mp�U1�^`JO����+g�p{��С�����M�l	�%�G� �ID�q�4X8Eq�-+0_ZS����I�2�|���eBE4Q��;��P�O2�%��.4*ȓ�݁X�`�j��Y�Va���0�Mc
��[�T�Wuu�A���PU��x�bw�:�2���1no��L�����[�7����WM�8��0c"Ƀ�mY�׆E�Adl���Z+���@��sT�ytE�p�7=Rs�v�������LlF��N��R�ts��j\.�vsI��:���4D����>�	n,�����X(��H2��Չ�T9�6�� ˀ^�&{&_���F��m�^4���`Щ����~8�<���y�=�\��"�0&������)6;���01~Rs��x#��-3����<�GH�9�4�&�wɏ�6d�L�;�\)�K
N�O���?��	�m):��_w��_�*��ۆ��&xK����-�!�XTN^��qX=�qj;�W���_ZFA�.���s�� �V�n���3ˤY�V��&�������.՝�3a'
���&?���d��Ws�##��hա�ȠC0��&��/^x}?*3x	o�����{�%�~����Y?� n�$�~�Z�Y�������I�����I�,������"/��o5��yu�(��*����웢����X��!4�MP�#&_�Sb�y��p��y���Q�SRL�S<�$`E�l$�i�[���-F�w"{�(8*�n���D�%��)S�b�d����X:Q1h�����Vrkځ�yM�2� � �_ۅ�F\�-L=���_+��k��W�\�5�>h�-^ ���x$�c���vD������hUQ�Z�I�o񷙷LRrM����Hh��6��@�A�F��"�I(����-���5����etI�Yh�`b�B.�Cm�~e�GR����C����r�ήEK�,�d�oJeΞ3I=�b����l����2[q��)��dn���I^�gq��]YP�����p����n���q�"���#Z���Rb�?��6M�J�N�'���dM�\
Y_W����3��{��(��`�	*�7;6�<�`��&���	��+3����"l� ˘����_�I�L��|�?̒I~�k��N!n�;W��{�����/��]�����B1(!���'J��vf".n�E�l�UB�˛\n�ʊi�}F�A� ����R�R�<6�Z$�h�.w��6�1~�o��n����N������E�e����=83��_͗T0H/�y� a���4]s��p��cWj$T���@�
m1wH�e�[���>�@�I���i�T�z0�:mJ#ؐ_%�P�.���b|5I��%仲�OEDV��� ����*8֌�t�%fG���@_����gc���::�P�����[�����D?T߽n�h�R䖻�%$ö�.������oF���������� 0�zѿ���M{aoZ�4�>�NVP2~�f�I:��:=��������KB[���u�RM�	��+D$(Y�N��>�'m�3���H!t�IsxB�����Ӣk5u��ʣ���(1�����)�6�S��?�¢������˞9���Y��p�Z����� &��P����N�����Z��[�R�b�Ai�X�2���h�%A��d�C�����x�>��DxR�IZ����U����80(1��֥���(vf�n#��y���P����͡��G��v�~����)�ESJe�m
!�7$Z�g�ϗ�J��G�т�+}��D�|�+	F��X��G�_�&~�Մ��r'�į���������������T�5-��e%��l���iǚ������"x�^��6�.�m,�F2a�B���3���QF�}rc�یD/(��5��##�p�0�q!��|^��������7 n�(�*��L��i@��p�=rs%e;!�}�
��frއ��D/�ڍ
��VϾ!^tWƶ��tT�/��́��X�5�{�Z1�v�zeƨ���S\s�wa�h�nzY������4��F�P	�+C�A�0����@�2ⷷs��C��[/ZgL�3���c.x!�6+�a=�O񃤦1�	���Ry~X����j�kf{�XЛ����Ǒ��>��N���(&���ۀ-�WL����:�Av��l=��޵k*)��U��[�F�MN|�$�(�����*��A���\�4* ����o`_�����ʊ_�OϒKg���h-�!�ϒ�d���E�u�9(llq#��V�z��`�r?�q�n�y��?����%���Fef�����xV��Oj�M��V���ڭI��8���ωU�� �����*	��H�d�ѝn����A�BAh��C��麪�_�2��iK�:�d�1�"�W�����lyE&I�Ğ��k�şᒑÆ�wzWQv%�%%��{Q�$���|Z�~$�DTt,�{A�yP�o�R��;�xG��,s��i�����.�����4]�$���0v�ȕ �[�r9x1���v���+%bj��?�އ����LOe[��X��Ufc�t��/W�~��c@�	W�*]+J���@7*/4�Ǽ�P8b�v?���Ȯ���%�%��c������>��n�Rrr��\Z��Ph����G���[�_ �i[����E_Yn������b��]4�: W;d������CMxVs ���[���*b���u�ަ/���g�2�����.4It��Z����,v�y ����ѕ*���~�"P�'�l*C�bլ.�jXF� Ǫ�8�����%kYEG>�{2��x�ӧ�VQ:�%:CZ.��]F�{��Y��
�Y��gf��}aӧ�X��bλ��}�-�&π�}��9��oT��
����Y�u�G���I�V��k픧�g5r��c��a������ڸg_���1�xZ0=R�mK�߷Dc���Tk��m�^����x�N�
��dr�k�U�:R�ٟΡ�w��ED��(c�iC�4M촀�Kl��!1�@$ۙj�xm��Z�E��KG�?n歍^���+C��!������eo.���jpL���ǅ���V?~o������7t]��X��zĖ�p{"7�4�d{�);�櫼^��4�&4�ã��T}'����P'�m��ǐ垈�^?���a�gz�mW-�8D�֮��D�Xhu~��t�D�TT�&�Ӝ�+�Ze��Y��Mc�]Pz-@��ֽ^��I(��Y[�tyz�qV=aU�[���/xq����f���Jݭ���7D�w��9�ϒ��6�U4�ͭ���m}���X>�@%a S8�y���\�v�E|�W^�F��KTP[�N"��a��sI�"��b�3�Xk�J}�WW] ffϱ%ov+҄6��	�y���Ԯ����q4@��\��ʏt�=L�:s�B�~/��1��J�>�P�
�~
I�3���^|By�9�O�s���c*g:b����7����E�u����ٮz�J|��T|[���VAH�4�4��|\��%Ԃ�W���pw!ҩ%���Qi$�y���"a9��f<R�� �K�NT3-��eap�M�u��P_1��66aT뙻��ccd��$[㾽K�nLҞ�+FC`����,��;��W�d��t�xY.�$��� �̕dyVE�4�ͦqU�,�&�Kf��B=��]"T��X������|	��#"���Z�UdM�G1��#o낌%M�R�����<U^����ΪdyI�)騏��(�b{1*���?��Z0U#��5Ԋ�����L�˩3^�-*�.ź��nd��Ͳka���#0ӿ�]�s��W��I'0)�Ţ�8ߵ.P]�.n4���,���S2}��nC�b `��{�l�JPu$�g�^�TX��~�]��V�q-��zf���<��],�(@~�.�X��Iʯ �re��,n^��Y��LP�{E	�����e��A6!�.���,�1� .�h �N!ag�;(�LK�E���E�����:����I�xb�?����G�;�M�
ek����t���3M�=��l���o���QM�$�1�_ #���#r����Z�E�㶝â�(�������n4�0�ص��E�;�S�Д��g*��\/w�����O�i��	:-�3s��?~��>5�c���]|F��ڶ���b�;��A�e��=թ�88����Hs���>eoCI�:y����.�f'���n�a��%�4:������GFc�ܴnf+�7���n��xu�[����M�Jw'����_�_$1M�N׹���2�]�N����A݃�NF�\��'�?-���z����l�����w�������v�U@��W���9��G�ffӉf�M����W�	K�$�<V�Gn)-��A΍p��Y�n��:�;�[�D�e�ߥX�F\I��^�����o~˻A�B���M
�k�F6���{t�fȺ��6����(ӧ�#� �r�lD��x��~$s�`����,�Ox����������d��8;10j�l͈t��a�J�?�n��yQ�E�k�G�_x�Ƈ?Li�#��Srn��B)z��%!�cv @Ѳ_\��tA��UOg��%��'?x�I!6d4�V�R��T�VL=$e�f��gH9T�)�
�R7QvM���K
�G��AL�_���Z�C��bO~����i`p���靡i��P�C� �j����l�6�oQ��"����H'��k�ש�t�D�j�>lm��m�<���!��c�5��T��`h����ĳ0V��w��@�sA�8Qq��a.IӃP�fe�=��GE�
��ƽcr�g�ׅ����JM����\�6�3�
g'�J ��f��_y��9����H�ƅ�]/#��7eDzy*W��1���Xӊ��&����9$�=G���BՓ+�կ���3q1��O~oL<&L�1���6ˎ��;t�_x�C��3��zy��KE��=WW��i
3�̀[��!D�}`��)JYf�*��>5"���C��>��nR`kߜ�ʰ!�J��u���:^�Y������.��Q�i��`B)K���}T����4Ȑ��z��i�����,کq�E�V��u�LYYҐ,��Y�zjµD~�޻�q6��� �oqs��HL<��x��?���F��B�j�h'{��m��%L��[d}� R���	��~Ǧ�@^�'>������呾G��,�5�$�4�挄� lU��:�!nX�2���G&;_��R�[\b�f�X&w	�7��X�]Ȧ�u&�ħ��r��-n]]��k����JOA��Zz�9�Y��u
��0}�_V���	:t��j 	�cg�����_�����Ix(;� �H��H�2[}�pR����L�A��9�(U���C3�<�4D��_j�a>�e�`
6G�n�sy�N��+�L��>y�U�oe59��M7��UE�Q��EWZ�5�.���,�6:�#�S��:mS�:�����?g��E|AD�������<^o�Й@E��|��]%�X>i
��^�vӈ�q2�I]6}�6Y^S��شx�X#���3�`Ui�(s�x!���20���80�r2�qd Vb��	65m���7�[�tZs���pW�W��M9�`������5���3�0*�m�2�K����a~$�<�L���=�.t-} �P�*=ve}5�q�6�X[)�a�@�����YVv���]��ԡ������'jv��\E-��pnFO�$xo
tנ����,�3i��
� ظ4~��p�°�0�P_���9�H�%�DÓx�2�{����C���o�ݛ�1Z֒e���ƍ��|�%�7��@h��U�`����46��j^��y�� %�^Q�L�7=��D6[L�@��}NC��DH�T�]�;��Y'�,z��O֥}>��M��8���F��g{�s��Ъ[�.xj��A݃ ɖ���	?9&m�N5�ɗz�>+��,[\X�-F�SM5=�����|I�J�F����5�?ˣXz�{�e�)�����v���h����S�(���D��`gďy���� J�*h8��-E�=����$^��� _nĦ.W b?���ĮlR�@Sx5��)�Z��sk��:��<�뼁�=d�k�ی��?�0U{��;�t1�$r$r�
�k��(���*H&�K�&���Ȩ���?\¤�tgvYUL!�\a�'E���>�l��P������)h�v��D�
R(�A��KV,����:٘Id� �0q���O-�C�,�Z�E��J#�EJ�+rL7��Ei�R�m���ϤJ����$���̥��ٺ��e|�G�N��2��K\��wɣ_�����ZH�u;y��`��N��`����]�H��r6� �}���l����'!�	�S���0+�X��w%�8[�+������a��n�9���*�3/�c^�d��ms��k!�Mh礽��L�ʋ��	�DI޷�%���~��q�9PA/�u�
J5@�K��C�,�ⷾ�Jt,�Z9f/��������X ����Ly问��/Ԣ�lW�ih��/�<�}m.�o�W��P9�b����CN�+ж	]��8��`��0�$&F��2���6$Qr�*�{Z�M����L�@�O�+��!�u� �.^�����򄼩9pP�1�cs����;�]}}ݽyw1N�a��f,+5�T�_P�k�v�Ÿ3�K�Y��ec���z�-����A�HV��y:%���]� $��}���# ij�,�ڈ�ꛏ��\��P����4Jj��k��{�&�U�̺>�[�E�*��Ų�r���/̬+�=6 O�׭a����7s�}Yy�v�;��ד�s��m�-�X/������ccQf>\���VZT	�<rc���(��?�Q��,F��@���"yg��׿�S��ż��+��tg���h����j��--�C�58��a\��+�>e;�~�d)�{�jx^���?�j����Un��y_���*��lJ��tan��R���`]ki%ǅp{����g�Ǥ�08�Y�-Dt�v���k����$�UB-�'G�[fY�x�sr��yۭa��c"�zu�qZ4p��J8���V��yR�>�^"玌ʉ�NnC��	���9zb��Q#O���j�JC}�0j��GAU׉�~�||�;��R~@���3��=׺�T�D�����b�JB��,w鎓7q��ٙ
���$G�aL'ؒ�۫N� ���Op����[��t\�M9s3juT<��UR������a�LUB�&6�=!۴<a>�đ�4xP�r�O9�&�ć.YV������QC��x�%���TԎ��>�r�&�[�j#
eK�݌�*����Eu-�A������~�X�}M&U��R����{/zd���p����^��#���[0�L���0X�)�����ߘox������ԃ�b��E�'\�|йҼ_�LWy�m�ܢ�fgg]DUw��Q��P����7�S���5�H���fi�#]"�����ӹh�X�r �<�����QkGfFhƞM;0ŷ[hf̸������p�ŋ���}w��O���+F����ܮL��'��-��w�ΚTU��o ���� �rjd����0[SM�JAm��XWto�WjC�ɳw�ޚ�
�g~S��ZA<48$��n��JQ��`>��4� K�s�ު0��JN3�ۅ�&W�A)Z�>e��Е�r�2~[{���k꤅Sj$hr*�@Y����UU<�I�H�"X|�0���I	�;����V�w#��3I���,�kםn\���1�'�%�$uS4�j��=�f_�t��^^�D����������w2[ ���������]z^b�J��\�8��|���\bsC����cr����bhTfV��K��	x.��X�,MǒD��;U��TL��'R=�6h<�v�"���a(����>����8{�)i�`���ʐ�k�R��c�#�v�S���޶��!=$Θ�r]�U%B9����(���5��!J?����^I�H53סj�_h��h�����(�Y�8���|���Ze� �L�SВ\��t*�3�ƒ�H'H�����ΰ�;lՌ�����r�5[��ɞq�����ZSZ�F��*�����̀�u@R_�O�AJ�Y�h�F����q��8"3%l�#��{�/�6n��e���7�wf$ِy��� �Iz��kN�y�S�K�v� ��HQ�xN��W�2e�ml�RY-�w�����r]�p��W�� �(1XV'�:��g���	:��Md�&y�B��a�!�w��4;ێ�ș����p���2�c�^��IAM��넡��;s�>���pbj����H�����v���pK�1}
�F}g8��g�	����YP��m���T	l�:r��e��B�����kHR�Ε�g:Γ���ЩL�f���q����@.l� =w�wq�V_
�s��&�#��u�,���v��N�d��M�����	��<z�<�P�����Ñ	��un�!�	[�[b�ޣ�|1�I�;��7�,/�F�Eѐsw��ս۰�r�(��b��f��[x���v��=|����#��c�]Vy�s�����������I#(\-8���e9�����Sl!3Ĝܐ�j�b	�v��._ٮ�%q��G�Wy����#��<�M��6D��7�����F<S�7�5��W��ߣ�PB���]
�i�y���uLI��ԣ��y��԰�_(JH�VG�r�`��,5O ��v?�ݪ�z�8�b0�g(L��ܗ��T��6��2��F���75i�3�����+)b�C��{���-����@�`|f�K�;߼�]v���E�/e�cԠ<�,i��A�̚�w�Ѩjn�ςR
��)�_�����8[�[�}ը��i-#��dқ�:;#j?�X�
�˻71�g��������LcA��@~���BhK[�V+�%�ڕ�ߌ����)[4�k�Ơ�:��m((#��T�����6}��C����\�Eby��JZ	��:�?0�.'�����w�4"��b���E��>�����t�C���:}�餲��p�t�'VS��Kz��_��� �{YH��o笑]T��;|�ͷ��.��MA��\5g���w�Ͱ&$^�^�vW���x�L���ܾ'��srÿ�B�F�9��!ͷ	��6��է��,��d�i��1�*������Ĕl[+�`��\��[>��)p�����f�G[�{gg��d1�RΆ���J|�+MQR�O0)�3�U��>����x�Ѵ��N�0t^A��N���E;n?߃RYU��
%����w�MT#�����������Xz�� (\�?Zl�V.v �v_��l��z¤T_Ɏ��`�����v�~�?�+��jy!^ԇ6��_c�����7Mu�N7E[�.�\�&�4�V�^*6��=jvOh>]��Hҁ��/���Ň2ʳ�kS�mN���ۻ�t��6g�L����xrqhq��^}�M�3�F�?���w	��zw���`
�PjGy�+N�@*TH��?mYߡ.z'�@�ؽ�IƑ����;�w�{���,��H��֪���E�<��c��ނ�g�qGЀ�<�Isr���n��9C���i�>���%6R
p g�(�������>H[&ܐ{v�E5,��r��Aib��˴����x�v�4��"p���g� �����M	�����F�Ё�3!�k�Y��U'=�͍ӈLi_ ��Bt'���.BoC0l;�&]�H*��n�b�4��3}���'AD��8��3{�{��!Γm��n�2^6�6���#��a~���w8l��B���|���E)B�Y�
;oW��!������(���]7Wh#��e�����~�V�'t���˷u�E;�5�aA�L'mr�Q�$�q�N�'\.��R�.��d$�ݍ/���U�d�O��4�-��k�KД�֜fR��N��fيP�2)X�)/��K�0%�F�~9q�$@��z]|G�<����« ������q��3�����-!8�
```

**💡 Solution — `images/pic-article-02.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  +   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  +mdat 
f%|{2�V@A@��@�Q�:[S��f�cdj���>�6����`�IE��
��.��������C���RM��P9g�#�˷6ژ�rxK"��Pr�[ս1F�������kc^(xf�[�T��6�����sYyq}���N��*�^3�k/9#9R ��?٩F��A��h�VTY�m�'���*��L�#y�p����hs��\����@��vژ�r�:aF��5�J�����Ꮩa'�%��}so�A��᧖U1xк�������)��@}�ei!�nE��rd,u�D���[u����"�+�q�K�t ����3}_�X �dA�Fcǂ~�Zi�o�&��R�6Z
y͸ઁW}۠("�W}���9�!)�u��]��w����@�4�?og�3m�_��4 =R��KEe�N�O�m!e�<r�A��vt�����NcmO�2�'ܚ�y��J��\��/���t���X�Q�t����C���`���Ars�v�ޙ�ݝCP�]=�@��t�j�9[���ԯ�ڍ��
s�Eg]�Y	�������e %.�v��=���]sO�R����+8�c#B�E����Qo���#ঢ়,6'�pY�1c�'KB.����<
�9�[Z7�ұ������c�8�MRˣ
�I7���Y�-�l��`6m_{���� <G�tܽ'�V��:������K��?g>;�Ivݼ[Kئ�|[b�u�,K5@P��y#�/��Ds�N����o+]�wB�z��䛍�	����p����V�G�R�6����&+iسaLX���q�yXޜ8-E�KYZ��5$�Mj�S�Rq���{��B|ڹW��B�Y�iK�����g�ۤ,�p8�sa��u�QKa؛ߗ q9$
�w,��Tw;2��&���"Ό<t�p
���da��hف��?�m�F��v� ��7�>�t�4�`8d|�n���ƿ���L���@�m2��7�;�YS4��Gbk/��]�u�����)�X���8��X
id)������U!n�_Ƞ���ʝ�d3���ޫO6��?�p=OlQ� a��||�r�`�$���ၵ)��CW�BH���ò�g�\��.�M��ިGL:y�ɘ����oW�7HvJɥ�o8^��7���΁�V�F����7T݌��▗ �?I�(���2�FP�P���	A&(��|L��9Xs�p���(=e�UH�n�C�ǥ�t�p���$3�����j����ou?x��'�P���7	��O����~�PG]~��=m}&1��Џ��7(�"�w6r��U��=�����ld<� o�^��^z�m5lE�@�b���+A8� ������A�)��(�,�{�;ݺ��ӝ.�܉�g-f�kM�,7�d�	r�?g?�ӏs����i��/����A�Q6�)I��yu����KA�]۬��: ���,�J��Q�}�4X�5��=>;+~�D?�N&J4K�yb0ƶ�D� ��������S^f"���(Kx�]�4iL�D�S�>�h��2�bS;�������=g���C.kh�b��O�v�{�~�ON��$�p�,�5��\�Ȇ-�Xt��1+ǅ�[epB��pFXW�����:u�9z��;��~�-��V^�~��$hڝ%���;�w`M4&�
���}�OD�-%~Zz7��*�=�y�h;Ց��7N�G�b�>�#"<@����8�Q%�	�fh�f7���5�G�@h�Y��X�'�B�ǃ�0U�����$#�L�lwww�:�:^�+�w8W�[/���� �+hU�Q=��%�1n(�\0<�Y�w�m�2f��!~��N�W��������ߵ-�,�^�º�sKyE���]�ɥ���%L���Opg�n��`�5��!�k���ki�ro����$L�#�0�Ȑ=O�0�jz�v��+� �A&L�<]����@�no� �� �?<��G���R	X������=�׿x>£
R����q��An�(rBJ�YR��i	�1ˈ�[�6�O��0M��N݈���jm90�K�y@JK���cA�=agr6���i`���L�i��首*�l�~:�_ɐ�.H�iڑ�R��aĥ ��Q<"�o�`^�s�y֭��m������ċ{+:�&G��sQ1.١m��Z��Vp���yd^$�7޹ck%���K�i�^	�/j�U�l�$�+�Q���wr#.����.� ���y�##�맍r�^���~I���F�`D^y����QVy.Y4�<x=r1?"��{��q@=�e�1#�Ȥ��z?Ę�3D=�D�%�Kl����_+F5�6p��:u�P _"�$sX�C�KmW����]�S�W������ �(Qt��ױ�Q�w�~��]�N���+��G� �"�7r�kאORbK�SEY�uQw,�L�$�W�c�����~(
I��И��U>'=�b'7=_F@A��=��|Q�>#���Vn��\��4��B�3�d����а���܈8�3���:��˶�C��dU}k9K�(8 |)�[8�Σ=���Ub�a>�h �$A\��
��ǗǺ�A�Kh-(�,��}6�m�k=}n���N'C�����3(����h�<e�O�7�
�l�M�T�K��H��"~�»�QªcQ���H�J�\a^�С�*ށ����b�. �~�-�>=c��Q��B�NAA��e�"��O!M`Է��b�-P.�����̓� #cw-pA�f�=�ț���fh����ƭ�X -Y]��J�	<��ˤR'���\�|A�+E."����M�o���)�m=t�{-L�����z���f�%c��V�p����g!���n4�da�|J����ؗ�����zQ�:M"��b��>��9�
�H � �����a�k������ݹN��G��$��J��"��+��o%놘ly����Q>�eے(f$͜���C��Qҁg�{�/�"D��MD�i�(������z,�O� \5�s(C���R�ÔU� z!�������!$|��Ϡ�0D�Á��^��l@Y�:Ca�H�e�8��
�O-�!Z��<~Ƨ(H�3g�#���Jo���{S��}�RjWpzO���pک%G-�\j ��%.f�0�?Ugݜd���6�O���$υ傤
�ۆM�����4y)�Ɂ�0&Ԣ���[tUhD]qw:�ݸ�lZ�o��_W���['��T;ԏ��̭�
h�^��������nm#N~�<�W`Ŭ~}	�B��(2����}IC�G9�z��� _!U֔j��5����h��qɔ�`K��DP;w��tI
7��9:oH=8,u��Mv#�u�#	<�=��m7(������2z��B���Fq	��J���3;h��[�P�mg�e{��y�+���2��w�+@�m�����2���P�7tU�*����c�6c�6����*�L�H醝P�;GHm������N5	.�Ǫ
آ�"~�d���|���{ed�	ĳW�	ێ~\�*W	��&gyw��=����w'��tE.����x�\*��8�F��QN���iB76f�p6`H����F�E���!=^�J� q��i���i�43�ܢu������<a��q�(��������k2�]AP8�l���#)�>�I��5�*fp�e'mr�͂h�N�_�2Hq����� � `�P����S���3r2@D���H�-NF��P����=N�:r�H�#gBO������K��qQ�X~&λD�~1Y��b,O}N����$@���[F���)�>7�v��0:\��ߎW@����b�	���1쯴�	.2�����j���a�R�0֌��0G�U�w���
m?H7���h ����NDH�|)�>�?�{x��B+/���vuX+ +�P������nD���8IC� D��F����04�M�i�6zXJ�������T��?���v�t�3�����UF�Z�lݺ�|d�����a��X����J	�-��?��czl�=-	�����}Y���R�HQ^@ʍ���1:���gy|z����R�U����ы�������P���+ÏS��ө�;��!{�ZZd�� ���,YE�PG�-�A�o���r��\��(��8n��U_�#��/��
g	A��y8 ��i����E�N�8�||֗���0g�����QMSM�f�pE&�CnH<��:=*�aM�o܃��laQ�\���Lf@�����t�Z>�i�z!�ݽ�˂��ӈ22H`~��[ub���e�����f/�1��v��@� ��$��
��>�l[X�b�dŐ��D`���~m˘0�޼�p9�PK��`��
UGvw]�
�o�5C�L"���V�@��8D.ԏ*2�xh*!隟�UIog��va8�C��$�����$��'�^�;?�!�ݲMŭ����r���S�f���S�,p���PE���/�|�N�lUDZb;R��Um[:�2Q�pwt�V�A���;<U$W��^����` E����00/Fo6\��ʗ>�F���2�e���W�DJs����A|h��`�E٠���;.���m�.J��]/b���7btfM�� :�e�٦ws�s7w�W�y4�g�c���"�	�YV��rӾ�c����A*��ؾ좷V�]�7(�+wl�_��
���vUr����p!���q���gK��iz�Vc�uOh����ttF*ʊM�&ϸ#�&Y]��*"�Z�A:�,���=k69C�xĬ;������s�
���"�ی�u�$�X4�Ϙ
_F��֦�T�h]���-�����a��DFk���^�8��_��S 6{�+f� %\�rFZ؇����3�:����6g?�t�p�ӡ������ �.���k%L��AN���Ɉ�#~�����(^u���F�5�);�z.����T�WI-�o�i�3f(�[�AZ9!�Zm,'qz�r�p%��#Nuޏ�R垘_*�[�8K[��X��Se�:�D��&�d"['/�ߵg����م��UT��'��p�B&�1m_'�m���4�br�ϋ�I�J�+�5�)=ٸ9M�膃���O~� S�u�8���ߥI"�/R�	�f|�n��Q��N��+���%Nj4��Y�v\�b�*?���#��X�ql��}�������P
��X|14�Ov�����H5����t5�M��`\��_8���vP����_��k�%@�[�,(+#�^~)?�{wA�D~_	�� �Kv�*�%���B��!�O�D8x4���'֠��n��)�{�J�����k(~͔����9Ò	��yTCB��|�75
�lT�ᓼ-<���g�E�蠐��o�'RN+�BHq�~s� ���p�/RsbŎ��� ��ӓVstNa�F3[�<��R��{�Z�9��xw�@n��Gn�Sv�̔�aP��ki�����+���?i���V`d� ܥ����539s&�n�J�_HWj[jO�f�h�f[�;�'��U���_��݆��bO�������TѴb��R���Z�*��_�
�7l}�P%P4��FF:�;�)�*�tR4�mRZ��)x�A�������3�Î�g�`�
ZA�bxٷ|/wj�L�J�p�n�~Vi��� �49�냻�5��a�3�6,�&��:N![��D��{�L�c{�l��c���XWȯp��$E�,@�.�@E�MǦfT��g��ܸS"w��$K�i�8�ڍ�?��k�;���HX��� �+������=�g����F�<��p,����"j<�{X�6i͔o~��з���[� �0rf��RRh%F��Ri����.�7�x3�i���	��t��(�j����m�$<�(s���1��+y|���3��"����/v� 6��TĊ*���@�P�-C�A�g1��($a+X��H��r�#�`��Y���<K�)`1K�C;���%���u���ח��_�E˙1�oW�h��M6΂���-|��0��]����Q�;t���r6~:�]����.��E]�ۘ���[kp~^���a���4�r�����E���A�ٖ�+6�w�8V��\2T~M%��/�%`�!%�?�h_�l�.x�eGS���`�P��s��SL��>ñ�X�B}Yd�0|V����aod�,㣜����ټ\r��G���L�s��w��{�Y,�Cf���?����~#H?��6���Vd�"~���H�[����w��b�W��;�d�ܮ����߳��M�^���̙����xK蒿1��*�Q�Xs#�C�8�_���$z+�.U���W��/���4~Q��Xy������g���N[�RNx�Z��7]��1��.����>��\)ބ�+�$����4]�}�m�}�W����]g.	��.���6Y�+`X�m�Dk� l����󆧇�ʹ��g�-M��C�T���o��3 nD��a�����BQ����K)RJ�W������& �x�#,�3�t�a=�M(̎�����!�^c!	S��!��v��R����q�
�8
���cD��1��?��l��Rj�ߋE#�<H�aNx�.@n�A�	/��^	��_�u(�5 ����j��_M���fy�A������_�$��v�Y�����z�83l�B��E4��M��K����I��Ҳr:��l):�[8kyIc����o���i�Qى�(�^|ɍ��	�������48�xQ�\u
5nYI��r�����I40��X](Y�e�ef{/�:��$Y=���o��k�}ͣ���(X��x�\ŪU\|6�	���a��g�$���fOמ�ʵ�G;Q�!_�/^��L�x_$l@4��<D��C��=@�o�~����@��Mh����d�b����re��J1�So፳50	��>�28�*Ys��?�e����=��$t�z��v�H����k@�9��]���d��%�p	�ɑ|3wS�ɛ��5d�hf[��iua��c�w����{����ބ�
ѱ?~n� {Ύ�i��?���4g���`#��hʱ!ң�D�k���S!�>��(��L�]�Ϭ`g���,�<��XşC=��ƴ_�2*7SvM9�'	�g�G�uN-�D��x��2��Mv&������ĦٝI9��]`XOE���b%�z]���&�����I��Q�x�'	؜d|�O�/��J_4a��d�y,��L�N�'T6�����} �X@�[[����Z��J�V,	T֑��z��je&/j�馻�������:�QmP*�6 ڢ-��� /��b^��<�{IbD2	�0�"W|U"�<hoy[�%��dj� ���\ѷI�f,�R��]�\Xo�1$���&ҭ3h2/��l�!wYh4��%�Α�4Q�_R�ǖ�E-��������z�"���ꝡ���<M��}k7^���t��`|k�V8|G�`91@[J�,�2�$�69�Eo�xiCTK�J��3�N����K؄��Y�|I�p��;�<�!�w S���pr�e0&�`�S�������]F�±�Omqn�|Eԣ������8U�u�8�^���NHٛZ�����W�G��� ̨��,k�.�
��~�^�0΍�j5��8����5,���O��:ˈ]:�0���
��<�����,��u:V����W��d^��$��q��p�Ke;˯����%�no� S��;o�\O�:w�Ē��@-[�G�_���jQOt�察����z���xj��bX��T�:��������p�w�����DC��tػc~��qD��Q�I�AO�u���E#�}�Pˢ~F�����1�4���L��ڋqw���m(��y���ƪ�Y�A�h��yp��ǖ��/k� ��0�x�"|4�]3�q"G$+�d�������a��+ V�҆AC �[�C��A��I�_X�*��^O�.���t��k�����"(�iXh��葸:(+ ��Ai�߇�sQ�Jo�������Y�>����7](��O�9�{iYA=r{���b�)���63�eu�E���[�+)`+wު6s�6��'Vt秱'Lju�������5aP(Hq%o�7R���:���xO�������J,'�`��/�'��:�ݥ�v�.M6��>n�D�]�w��HXs�\�l�<�Z`��a�y3�?	pv�2���)�Ѡ�aQ?x���������R[HB��>�P}�dyR��o#����Cj�;���W���J6w`��9�cP8�W0%cRFLOƣg���]�wh�=t��پBU��M
w��� ����UV�p��Ԗ��cX�?��>�k��t��9 ���/���`�8 |�YҴ�A���L�`�͜�5fz�x���&Er���÷:�#�v�G�a%C1xui������ H?�\؀Jȕ�>�����+yA��zƍq�!"��!�XE��#|��cIq�d�O�l���_B��ViN�6vi��8|�����������_ޭr2z�J�._���;e��"2�z#��iUb߈xs����ҩ�����
�L���q���v�g�t!�lg��u�h�)X�� �^P�,:���Z������������D� )���v2�`\���9��ֳmP��a����bHV�id�2�W�ρ��AN6��ɩϐ����(���U6�м���Lb��f�;����J���w#}Ɍݱ?�:.]$o`�ag����>���7�NgT��h����T�Z�Sty
���J�+�<��f����-Hx����mҖ�2�6t��٢Ӧ5�k�ו,���ܖ`B�o�;�ky	��"m�������o���������ONa?����5�B�9�}�(s6u��V��#Z��2��OO'�����o{�GZHq�[���Y7�\���r������8�+�����K��7�iXݝE�@%Z֦J����[�*��I���jvW��^/>+&tn�G[2�3x^�d�*�U5~	�a�-�-G\F�?X�y��fd�-H�w+���T�KtӜ�����0��Փ�2�f����1|�L?
N��IX��GD�O�7}SW����]��+@u���ց�մ�v�A��<G+���j4!~�y;�/՘.����}�2��Ka�J z|/����?���ēL��D֡[��Y0��E"�J�����HTq�w�����q��;�V�7̄���院�?��&�+��X}Q��
�����VZF�S���7AȎ>2�a�o}uJ�E'�����twMܳ�i���_q��!��y��h���Mb+��Ǽt��\��/�!��MT�Ë��dw��̖���t�}r��t ����ϣ�w�"� i5�:�i�L 6�����^�O:n�!�T�����_?KCJ�ke�]A|�����&����]%[Sv1�^����]�7��Ŋ��N.:�l�#��K��+���6MK6Y ���d`�3B�r]Z��!���d��������ì��/
,�ܲ*sB����̢yk���,�]�_�wS���������Cy\ܔv»�b�E���ծ�q��_$G�BA�ˢ�_���Mf��m� ���ş|T��qe�����E��Mj�<f�.�=�1P�}��."�fo��S֩���q�����N�ӃӢ�Gd}�����R�0�=k�/+8{��ɥ��Oܞ�Է��/_w:5�@�t�$!6�n���?�x�a��>���XbE�qll��I.c�����9��U��4���T鷱ʭ��~KqO��� ���tpQ�͒�6�5.~Iތ�jN��T�Ŋ5e?�==�%�����W��g�i��.j��Ʒ䰵D:��.+y�y}��!�)8;�`=^NN5n�N�S����� *���Zh���oY�+��NfR��a �eRH��pp��TW"P%�E{()��<�|��;G���/��~�V��:��v&4�<�f.V�JG9���5Y�T'TZ];����TN ��Ť��^6���ٽ���O#7E_��ph��@�J�6�	���{�����g�)����C�`oJ�`.k1��e�z�>Nb�8Ft�`��p�yq>��l�&����l+٬0����<��O�3���`?���")�>��s�j�Eh�1��C4�*�kK�R_+��M�[3閃>�j+Ϸ{fGV�|���bM�5!����K�3���CB��<�0�y���W�ST¶ �����(��i��Ks$4�6�3�ߥ�de��}��Iu1W���؏Z�*/QǃOI��&"���(�����cY�J0���<C���"��"j�޼xSyN<�2e��\����q
����@i�w#�i�U�:~ 	&.��Í�a���P���9�����r�F�)���"lcab>mZ�M|���ݝ�#n�َJt���Ї����rZ�.p�C`�}������
��0���_�h��+��n�S�ω�5ȋ����H��f7��O�(����)��~�u^�ES�"�O�FP��V�[���{�oL�IQOo4.�4�<U����v���+5�o)v����V��S*O��<�`!�[B?�4c�s$O��d�@��C�(�^ũ����`��'.�i$	���m��]��{�E��c9�QJ�#p�JB����h��Ăr%�e��|.{w8yʺ�
�Pe���i�^�6���^}�ʴ1��0'W��yuw^��L�#O�-�yPVx�-}pҐ����(Y�>ڻG�H��]��=��2{m�S���#����(
O}�H����0��::D����W�8��fɸ��W���v@�[^9��"��������ܲ+���M�h!Y��V�U�}��A��� (1�
��V��f��b��p
```

**💡 Solution — `images/pic-article-03.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  o�   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  o�mdat 
f%|{2��DP AP�g� 	��7�<.�R����G��	/�V���� (E�;���eB��3+q��qST��J�m��φZ^�{-n���h�%������M>\�zGE��B�Rl,aDc�U��7s��G��&
:�1����rS0�`��o�2�͡��WXՄ�B���%E��n�?l�� N��&�RRΐ^��jg�o�GTjE��I�e@��.�¿ �{��U�ΒZ�UP�XIN�,W����H�;(j^(��x�Fa�гٽ2䣊�M����q�reE~�����l�!��yt�1�1<\��{/˯��x[NC�'�G����?��f����įB:F���#�Voe�d�/@nw���?彼q�*	C[,{�1[>B��
�b��[)NOoGm��p�'�j���Ϛ�.��Xl2�v�N����e
Zm�wѽ�<"@E��)"��۶Y���\�hqM=&p]O�&>��{�9@״f|�e�B	��{�|V�À'HȀ'"�~�����l�z#)�E9���#����$@X��0������B�<P�߄���oX��� _��2�+9�2_�D�3�� ���޷=4�U�M��%|M�5`�]~��U�܄�P�`IW��p �HRV.�%C�Df���h��I4�˘�ag͘��k�A�<�Vӗ2��ׇ��go�OL���#�p��(�84w���&%��Q��f�s��D+{FZ?����uȈ���/�h�H�=��f^E��a�Fx��j��MC���+�_�]D����������� �*��9z~�Ge������� �z\�;2�+&E��c�Ȕ�f����Rx�n���E+%�����ʨ2�y#>t�7��ؑH~��S5QG�&�Ca�}�)N�f���,dA�h����/G��4�Qt C� |2�E&�,r��N�^ҩ�7������;��n����i������@��Ҵt{7��Yz�������}?��c�����q'��/���1�)�@�ԇ��G��-A��+�-�+��i�"��*x�7�Ck]p��`��%������~�O3v&��
@OenG�s]�����}��|>�'��(��3�:T���~���T���4��:��N��։h֨��p��}8����e�1�)�*}Y;$�t���Ƞ�F�,��ڇ͛8�b�I�+��'��_F�Ь���r�s*�,7�$���';r���7Cw�*� �-��ʮ�Ժv� ���w�P8���e��Wb�&,�w�I;
gKpA+s#����Z����9Y9�k�c��n�\��Ȉ�$XM��N�T��^L���q?�e�J�":80�	���CPvu��Ib)�p7�1�u��[%;:��K���S�M	���S�;J�i���Ǡ"���= :�k�l!���` ��s��`��3��޹:YE�OV����5A��EV`9Lh�Ƭ�a�k��,*+/����]m.�b{�@=8�B#e�-֗��[`��}p(2ҞR�]��I��J{R$�E
��ax��}�#�"�턙�^}
9 hc�S��un�=Z��7ĕ��������%�[�/��!�.�!װ<��k��BZ+㳁Eܐf�^q`�[��2��f� �b,F����F�7Ln�_�����W{�����~��odW,��eõr��e5e �y��0,�q��|���]���8B���pd������٩���������N?7O\ɦXF�_�R�ZheM�vS�/���/Я�ٓ�9�]i=�:j��Oxz�S�0�Mb0 �̧���Xt�L��Q��`o`-�G%ƪ�bK1g���d��(�	��}�V\c��X!�����A���+EQW����3h�	^P6�Yγ!. jX��*��x���F�;� ����T%Z�u�h�#��14G����GQ������Sζ�]�����Y�F j�ك�S�q�o�B�N0nBT�g�P����Ą��?.���B� *���2�3k����pn���615���~	g	�EE�z�%3�p!��< �+��b8��"�\ ������{tOd
ô�ȅ�@A�&1I[��gw���9��C�~���"
>*�D c�����*�#k	��E��[��P�U��D��{�./��rO6.?Y��hU��e'����x����x!e�(�HN�noA1����n�`����}h�I=��')}@r�),�Ҝ�+�K��Iq�d��s��Lj���\̂�D'��*��m��c�*��N�������	�͕n�5���I]��8��)��v?�j4��U%�ǐP�-&�6INo��K�Aae���ђ2�q����ݏ�X���������m��������:�@��p^a_���~�.�]�{ͱ�Up�Um`�W��53���Pg���6s�O�c�+Q[2�c�\�;��ݯ4�U�J�v2�o�7C��sԜ.���	���կq�1�v�����4�p+,��G��χ����K!�9���G5�xx��� ���[E#�O_�B�Z� �A+�=�ˏo���e���w�����ʁ7z�9�y�u��K��p���k��[��"�t�l�gl��J���c��ER"����̪�vȵl����j���v�i�![E�d ��N�SFT;.#I����-T3�C��A�27��>������vAF�BU��c�%�?�G��-Yq<!�ӌ�"�@v��q_x*z'��*��mS%��AC����E��԰
R�x�6��+0h#>�a�ǚ��;r�Pb0Ne$ �y�H⌂��߼�cXz�ei<�"j�<���EѬ���-� �n���غ���1�2�z�����aź"!LV��@\
C4���pZz|Rsj��I7�Ij��wG�����!�!V�7|��J�'h95qO���gX�qSڏf�{���Q�)�X�`�ƥ'�!,J����f���\��V͹Z��c���o8ơ�UǑx(噡-j��E��B�Q6��W�d,��#�ap��tRY ')�?�Ŭ��6�����,8��D���x[�K�D�����@%�^ �9�Qz��bN���z����
������o�t��[S2��~J�ps,ɶ�s�dъ���C��k�i���
�LS��"+X]��u�b�0��BA����ӻ��Pm���d��
����y���I��@��n�#3��IukM�J3Д�лk,�N-���co��v�i�@
ؖ�.��(�uw�u��nY�H�w�@�x�b�����r>G��3`��d�"}���k5�f��ĳ�_x��~�Ϊh�H��8z��߮�%j�>�l�R�$��	�=���/N3&�#:�vr��ZW�5��c.��v0�[ͫ�[�_�ԓpgy�
���}�Qw)k@(B��ej���t,	���hG���ݦO�o�BN� UvKձ���}����xX �6�����|�ð���D�]���]e:�C�@�n��R�i�D�(��H�D��,�Y�N���������~�#��p��Y�4q�_@w����Cϐa�H$1F��K-�\�E�[�5��O�}�=+��g��9fVw%�%r�T�קvJV��~��Y��p�JR��a�6vv��N>�
�虛�=���4�����xT���$����͆����W����h|�3H��K�W��7�D�5�Z{��j��b��Ԍ$�_������P�Y�O�^Lk�4ih�K�}��_�U�\!���NW��8	�x�Q�t�λ�#8:$�~������:��0�BC]g�����>�1�2�\��D���"�����!>��_������+�:�tgD�8�_az?T,�8Vvv���K,ӨT&�.��J�K]�(['�������٫8���-��qJ����R
�٘�H�%�ȇ���J�<!&1�5"�+'١[j����SrƧ���ΐ�̘=A
b��q��V�jS,������Q�B�-y���ʝ��E��_�kQ�����_���ę��й+�yhx����o�5�$��O;b7k\���E)޷�i��/*�C
�ܘ�EsC���@��l����cB�B������|9���-��y���;xA��o����Z��c[�
�Q��l�]I�����G��үK��|{�x~�I(��1����R��C&�.kjI����WIL�Pk2Q�v�� ��,��ۇ�>��c^�u�\��׬����X�?X������.&��n��J$��4|Iޱ�j��&�<��FC㾽��xq�냾)�TC���P�u�{B.�]J�~ٓ<�/��$f`1�Vp��"=�Ε���/���o^9�w�q���k�j�VU�Xn2;�ƙƙ±��G!`s3���m�ӯ�M�"�ג��!QWB_����z>-�Ц~AVc��k(�n���e(U67�^�fOb��خ!V,
����.�_o��I��F�׌���C�f�����&&� WԤy���K��+��|;��>HD1��&
��z�nG����A�J�3-�/��n����r{\h#[�V��Z�8����\^�(cD��������&D7��$��#�Nm 8Xc�UuU{��N)a u:zК�� �dݳRp6��:��}�|�n���I���c�O�3rr`���T�X�5�_Y[��ɺ��~���Z��*t4J������5�6j^LW#z:�3��j��v�f��(ﶉ@��;k�H'|�p��b�K9��~��l�&~���	���}4���-�r��"X����k�~<����cvZU��տ5�|Ouk)��=K&�ۂSjiW҂ĸ�H&�hI�>�s=y�|rv̾0��۾ؕ�@���;�9�:_��-�\W�:����pj�O�_�!�$l�.��ɽ*\�H %�-t��M`�����������V��r.�����LṔp�"H��b�{�C�A%�lzVs20��R�%QHB��Ƒ�1 j�E_�4	D$P�FG#)jK�*D;a��I�3!U���6�I].��tz��0����҇W���	�} ���iy҃㎭wvx��[Z���tI�2v���|:j~Ő��ͨ�!�B��<�� 7��w.Zȁ�J,*(����רo���V�*��#%⯬Jn��L�ܝ���D�k/�fٓ��dP��л�UN�V|Ҥ�f��fq�)?D~��aY��M�KD�~[jɀmd��ާ�+�:�(�ݓ������Z��^��F�)��N��X)|��#�rLj�/�s��գ �Lq�bg�שB�۳�(III�Q�XE�l �_5T��<��.����\�
~�"3���&-o�V���J��P��:�PJ� HɴD�/�G����'BA��u��	��E�w�S���?s����R�y�I҇h���['�{A3���契��b�����4�L~�?����NVȾX���϶���H:8��]�#�T���t~�U��9�\˿�Fd�We}�m�`��u�*�g�[HB�m�V����M�ō`G�LT�Sr��P +1�lJK�����1zL���S��V>rs���D��3�)�;��C�۽ga5<�݅�i#����Jf������:�t0�7���B�7�@4ї������a�ֻۿ��jഝ����ȟ��Mue���rz_@��J�����i^�w:���_V�F�3��(r�J�ԋ����@��n�:��S�x�ue�ƅ˰J�����b�d �k}Q������z��`��l'x��n�jU�:����������(�."/����@*h����î�]�?��c���oEk�f��%XU0Q�$�R�85)��鄎=�e�E��y&�ԉ�
5?�����V��>J�&��8�_=��8e��0{�k���D�~&P#��֚_���gt�-��O��Y��)��'k�5������K�����4|�ߖ�;���=��0��>t��/�A�l���__�ma���̥+4��,]}DP�Q�dH�o5�3~��^��:��dl��i~~�t	���LD�K�Yly�ť�jWş�7��N�N��:|c�d?����$����x�d�{�S���LդJl��\3P�D��L�|�
x�x|e8�)�wqz�9����($�{��0L0WN�������6�\���z?O�VIW��8��Q0�(�FB9ūq�j�ס�/Pr�@�M���ƀ�'gБ<�HjC�>F��oѿ���N����0.Y0KE˄L��큌��Ò�g�$�i^�{��e�+[&�#��<���yM_2ۂ�k�:������΀ r%f��?����hhW�k-�xsVa�_��`�G,OkB�0������ZЏ�T9"����o(����N�kH&-���bPE��,��ʋ�l�Ꞥ�\��m��36�<=�3���%�5	�C'Suv�Y�	H<0�K�a��l����� t-��J��<���ؠ��/gT�zu�C�������g� |zgy�Q,��n����b�f:���c��.�q1$Oƺ��e��'���П)���p�j;�H��Mi<~�A֑x��U���D@EL�PG��&C��y�T 8��r��\K"��1��G^(���ʥ����4K&92c�1�a��2������"(e�O���y=+�Bv�a���3���w�!��O+��\���f��J�L�vYm�R����fc!�ě�w�7�}l�z)�loBj.0裯�X��k�V��M����BUȍ���$B1'�����B ��#��N�K��9ҫ�-�h����uZ.u����mb�qpD
_sA�Hsf�8�R�I��;�r�K�����*�z��U�V/0�Q��G��9�Eo+��*�&�v��!~�mw�T+�R�_�(�����z��볆�{���pV�V�zCǈ�(�l4p�hz9����e�ڕ�GZ!oTs�6Ux�p�D�O�����?���⏐�Xy�=}���b3մ�,/,������@���Vs^E��Q�?��*�)�o�A��H/��	i}�(��CH뛉k�o�2�&]wF������D��3��'��q��l҄x��A�����t����Q�L9>���c�x�Q:iD'hO�U�'D�[�*?��]����ϫ���$����G3�bs�#Ѣ�W(��9*�.mr�{��l��J��.�b����F���\,�B1P;�ck�Bc�=eP՘��n7�%���8,�mSQ@S{oX��������"�e�wrQ+�bd���o��;��'Q�j�gtA�K�+��e3�001�5\���aE��V��E>���	��:�ْ�m�U`C�=�e�u�FfY5� V���K�(�������51��k=�D��ĭ�V���V�d�
� ���VÀ�{w0�it�*:����Ϟ����	��%CQ���ij�L�Ü�Rg��rs��1�u�ow��S�u�q�+s��ǪR9���H=}�CV���Fk�_���.V���Z>�
b�4�~O��0l�+_��̗����;K�v�>v��&���t<ZzJ�} г�&���w\/1�$��lG ��¿��ݢ�;i ��Z 9�TCj;es�z+�.�B�
��<ڠ|*D�|�k�#
�篫�T6:�6%ӫ�v<s����]&rv�����yj��i'�Iv)�����;�_�<ܵ���G��A�e!�r���t�Q1��[J{g5M�K:Z!n�Bރ��<̱��=Q� ai�x�ly	��CA���֦	���ȈE:8^��,۹��솽p�?h��'����k��^�G�	����ي�1�)�溙{2*/"�}7����EC�s� b�
A�û��_�j��[�R���%U;(�|���4��D��@˨�)��&i�?���=Yã��Y��N�}������h'Pr9�'��~̊�x
����y{-��G���V�����TSu4,�Qhi^8j���<�n��J�h��4-��b(�N�\���b��%��I�����K��ɂXM=�6H�L3�HP�|_��
3d<���]��;�����x�[�����B�[<A����S�ic?T�t�k��~�A�]���"e�L�ش�J��_�4���� �ۤ����$�c�C��b�ؖǀ������EM�(���3����V�WZ^9���=Xȅ/��l/�i|W���|e{C{����n���_��	cy�
����Ï9��\���e���m��Lc�F�f6=p ��\?n�����6��&k~GK�\��o:|uYe
�O�A!BՇ2�E�U��K������#���^�#=A'��=�+�H��tl��^=70�K��Y[�В�O!s���i���b	U�~�K��{����92Rb�^C�+B�$S&WW4�\�\�>A~B�+�ժN��f�x��}�$���,��޹+�J�*4���ޑAJ����1x���<6I�.��R�����(*�6�!�����(��{�*ǧy�Dj�&<�-���p.��#�H���0�,�*��p�pG���lhO��>��wo�9����@�e��vⲾ�5��Z��~���xT�Nv
1�p8�Ν�bT�H~���gǼ
����Q���n���+`�/s�:�4�Ve��>D�S:[���
G����ĵ��Nk~�MuD �{VL
i��+qz��4�s�*�����X����t� f �rF^�o�!F5�V�V�I��
L~A���vjˀ��.ʬ����6�.$1��wKd=h��t�y�$\}���[; ?N_���Fi�L�gc��t��~S����ƺ����5����M����X��$���f�OS�N2�to`G���7�0t{�eD�0�20��xq��I��2!�w�E      �[��3w��8*��q|.~�JG�OcӺ� ���_��a@^���xg�{��I
�=zA�^�P2��	��d��5g�K�1p�h����!?�~��P�X��6T����[�,�><��_ط[��� �&�/A��ܱ����Q֟�l����S�ʔ�=R�
��\k���*®�I]����Z��1�r�I�.��D�A�Q���X�J34�ފ�]~�ʯa�1x�>�ۮ���Ӛ��zT�e�[�}��҂[V^Hn��������)�~��@<2���"L�ӑ{�t� 	�=L�e0+9��L*&�V�Z�kܣ����S��2�$+0G^���Y��.���K���J�@HSlXY�r�VR�u�|Vd��Yvu�������l-7y�ۆ8����D�z޼�� Gb����i�]aUCC����^��d=�r��j�5(! ������Ϙ§�Mx��X)���c~��^I<��X%��?�X�JvkA<-#���O�����q�6b�2�F]�U~�!�b��2C�/����}7vr%d`�[�6R5G���|<��������É��a�	     �6��`Р��<���ɰ���6�P�F�yc��C��8)�/�Mr��:�W�7�"&z�́�����³{�e�mV��H��Tp�馍шcӰp8fH�7LB3v6tL�FIs�ۂ:C4*E�)�qd�[�0�+�{�rѠ��y2�i�^���ѧ�\qK����D��l�s��)c	�1���R�G��a�����L,�Z|�#�,�{��x�'yvHx����i����e���h��R}��q�b^����
q�C4V �#/d�G��^�I�|/İt�U���t��p9&j�j�Ys�h����w�Z: �V��8���|Z4�O(��ќ��%bC�r�/�'�N��4nǟy�=Y�y����s:_F�w��o$J����,��	s[���k�����#xE��ǑeG"(
�%
Z���S[	Mq��K`?��'h,�-�m��Y��4A�Aꇠg����@�A%���'�z��Ԩ�������G�lNyݸ����l�.�!	J�s��9�dt�$��@e�\�E��U�B�_{��Aٕs�S�I6w�lD�l�f����Z��D����<�������f0�a��R�h��������K�q�c2��☇y��X*b˼N�*��6���"\b.��So����͒ �k({<u�oO����]@YH:QP�\݈�X�����0w�u��JȎrY�9c�D�G6ఄ�����c
���Y\�p�Xy�0H�w���e��d���w�3=����!K�F�J��Ϟ픕F"�j�o��Lp��\���^�]��HD������$��cָv0�c���&.q��/���)Z�޷ R43�x.����aO0%�����Eb�dff��۰w��?�h؍{�A��C2�&P+-��K%�@�(ς�2I~���7H�����uQ�t�Ey��o�$c�$�"�s���K��\�Jk.J��ˑ/�ӧ�:�S8C�o�r.��%1Sy�!��ơ٦>�"J�|v.�㲟-c��˚q�V8 y��WF���w.'t�V��N[�˻⻔cؒ��N
D��#!<�Tdws��h�R.٦kz�+�[9ڦ� \Ѐ�Rn����@@d�p����X�j����f�vc%8���Z}�0���Eh���0��MK&G(Oܵ'�{�R�r��y��^�~���"!^Ȁ��1�_�����'4����u�*�ɍ5�R��֒��Kt�Ok*Ad7�y��|�^���M\��9�����D��Cty��     �����o@�3��gs�	b'��š��BC��
��A�׻���,�>$W�	�'��z`��"6����y$Z������b=��.Zɧ�VmR�|��m9ǎK%�N|�{�-J'�dXTeHa~uke�Јr�~��l1� H{�`�Ļ���ߨS��C��J�>���Y£��܏�]�'�FB�{\X�4�_C���w�w`� ���</������5B���<�0L�9wO�ɠ��7�kg��aP��7k���@@��Cgٰb�1|�����6�귬������5��ۃ1����F1\���Ox*�W�<W��|d��WGR��t")��t��,C��İF�	�SDgq?�';}<��Ji/&��!������ĤaE�أ��`k�B!���f�e��qI"[hz��N��$dMK�;פ6�|�R�-	t�@�M����Ȕ8�n�����C�>AqM��i<ކ�����|�gǘ�	�惻�w�s����T"��M�"�3J��c������,3��H{[0�M9�#/�������i����DLj�["�S�T#W;�t������U�	+�/�F��n���Bw�<e8u�
`КF  /}����>��M���H���}��KQ�Mzď�v�l�+<�w�QX=#.>7�
Y��
�����+���H����ՐŶ�����*	"|p�1,>�n0{W�T		x=��'��5���rtK�B��Á�6j�-��bQ�z.JO��H܃�ڰ��8MҐ�,I�5$!���̧k��S�XI���/l� ���UA�76�vX��Uk#_A�<�
	y8��Cqz�>����]i�>������T�H�f�Rj�;_W�m�����&��r��ERCԩ\��(��v��Rһ��_ҍ�x���Z/c�
H�7��N�fD�ǋ@��i����ˢ��~R�W%�}>���m����[�HcQ���@��6�ڒ���k�0~��
5��n!P\�miY��t�(��K�L���k�G��}8օ�}p���`I)b�� @ұ'�^����X�H�⢟I��R�6��\��D���^p�����ϧ#�%�ZL�s���N�B#�\��e��	H��zX�sp3z�(�K2�i#q����*��_��O�)�����a���6#�vo�^}�^{v�ه����O^"���릑�C�����僿[H� O��kJ�£��� ����5�bJ������B�S�H`���$���p�`�ͧ��d�9� z��!�ݺ XC���z�"��,�{N��C/��Q�6�`_]�D�n	�R�x��Pk3Gj��h��}6��BA9�T!T�jz�O���d���(>�q���h\YR��a�]���9���J&��J坮�0���%<3"av�
���{�@D��݌S��@Li���>mt���:���)#���QQ���]�ְ�Ɂ�:#����K������U����xwS��k�r.r��v"�jڳ�l���(_�-��K]F"j��7��Y�
���~q��&9={�<�>~y��Q޲�}o�"D�ɷ��
���!܂����dcI����:���ڎ�Au��tT�_׵�~a�)��RKi]	2��@dJg�O��Fٳ�^	w�<DFe0IG����{DJ�=���~u:J�M7]�,c2I�1�'������ej(�=ю���ߔ"2O��M��&;�q8,�A@j����a%�$w�R<���L"V X�s�w���MI�o1_�H���)AK��ۙbm���Ѥ�#���)��69?ĭ�W=��c����&h�.6�Uyt�07�$�Jp�f"���aڝsx)D)P�$\���0|�ymb����-O�ף.S~U�Y�"��y�C���S��Q���9�F��~���ޏǞ�	|��O�|&k����Ӷ!M�uE/�4�g\��A$B� �r�%k�:>J�`(��w\9��T��zUؽl�|o{酪1Zk���e@�!6h-�Y;�|�� ڞ�@p����E@�!�k2o�;bb��ӡ	Y�
VG�{�� �/:��t-/��쁙^�
������"���ʳ�(�WZ�2揚��=+��J=L�K�xV��ߴejih�l��Xd�	���7>���'��!O�BZ m�T��
�G�cGɛ3�����a6�ʈg�7󉮈GĬI�P��ƆEW�kKY��e�R+�m$�˙PW���c�E8k�K��M��{`���@[�|����,w�d�ы�>��T:��#v
�VL
�[�&��F�~��Z��2ȣH�42����Ra-xw200�����?i}<�r����_s6���q�u�Lc_�d��2��)%W��Q9ҭ9�N#���A�} �n�+a̧�X�,�����iV�mr_:)Z�Ķ��{/l'\�Pi.�n�&�?.�g{����..I	��:m�ʮ%h{�f�.����XR��+I̝�ӳb+��r�����۲]��o�21>|���D.��WT�D�:1<xM]!��i6��Œ�IlC�r��C����.��z�1� "��VȤI��Ha��9���X����mS�
�x]�(�,.Af�o5
|	��c̲�܏ͻ�&q�Χ�nd�vf>�n�uL�������<ǰ��&\Di����s�IL�J�p�W�^� 'e�8��gBV�Գ(f���Ҽ�݃�wxm6P��0)��vg)D�iegӮ�M��1��3����`O/����K@���~�`BAԳ̠�4�iB��F����i�g0j�j�U�5�4����)�OVNp��͡ь��$��r�_lY#�����4	��$?{�bY��2t+~	¿��G<]
�[�8�n
.�^ҙ1����������8p�ԇǫ�A�yrT���O�����uYJ��\��Sz�����8	|0��._��sX|[�yU埈	�y�^K�@P�Fy�s����h&��L��W�D����f+D��\�.D�� ���	�����a\�.Y�\�\�d�����X�X�}� W�\���s>ua�ԆW��yN4E�&{\*�伌��3�o��n�Q�������쳹�6�O�Ga˟D5A�ڡ���6����I+g"Wu�2�2�Mw^�z��SOU ��rFy�K��X�s2[�5iuznc=1T��r��F$���f��b���G����`$��	-I0�*�m�����*���|�Q����=�)#��'5���L`#�V`�0dۨfER$"���S��-X��#Z�"9�W�����д.�K��	�E�S�3�R���Sb�F
{�RBo�8%�����	���Kh��f$��e�ܛA?ct�k;î��,�C,%3�D��9��KV�[�%���%pc�I�l�������K��.J��>~�/ :3[M�c��}��:���������/�Fg���D�M���>�y��`�#�L�j5%�?ꅽ��'��jӦ�[{rS�C��G���|�2:ƃ���Ü�3��9�5�7��"nn��,�/��y-���F��3H��\O��Hg�\�RM�	����#��F�Q�W|/��V1�y�R0���w�c��轅��	�X���d�X-4��W>�VV$���Ќ�X \��E�K�;�ۮ�?L��75�Lǚ)�:��q���
\N��T�9�{]�/?��%�E�lv���A�/v�u����� �CFq1飒e�	�S�b��D#�����U)|L$`�:�^,���AH bm�JV]P�hB���5~���o$�X�/�+����<�������:eT^����D:H��~��0���1?Y�QŠ�ɀ�u�V4J.	�m��b���L���n)��n��`����9�8�'a�J��ړ��ӳ���m|�R��jd�(	ʯ�.O�@39wJ��z��ʳB�h7e�猔��x[TO�q|��S��y�y�#O�]��Q`�ݑ�� �s���h�����K �Eф��+�B���2x&���^��=�9�,wHp�i�k��\H���mF�`BR��w��'����Z����.��B�-l�WS�L.�z�^��?��-�4)�����T*+�2��ѱ�=V"�D�w �d@<T	��E�6h���x��רK����
C�j)�u�!;�9��%���_nυ
+-*ևY�k�-���|O�/��y�)�{� &�+"�������'���F�ޯ-_�|�h��x�ر��LD��C���V19��3?���_�⬖0x.4�P�J���i�-]5�Z_����S7h��vW �/R�� (���Z��Tt����Ǐ
��?YR4T����gM?�j� ɘ�?D�T<?����vI"�ҵ���c��b��q{���ܦ���Rοp[0��V!��\� �ʗhʕ��Y����1Ux�Q��u��Kn�[���A�K_���--fČ�J�/N��m]��2}b�%R�� ɠ�  ��pBNНI> ��,ɠ�STi��tU�w�Qb�,��ӹڤ�ISRqEU6AU�n��h�\woP��ޛQ�����C�ʅ�^�<\Q�Ѡ-8,���w�l����"?�����ɽj��G��͟n�N���m���G�d>�R!-g�X���'��|o|��J)�?q�1H~_�����,��u��zAE��n�����r%O�^!��h�ZT)28@��(U��}��,�8���Q��@�nt��MR�=�k)�ǹ�A�ߗ95�+�ISf?�g����y�~���9�J ��T���"�E��1��q*еI"�� 3_�!�.����8����.�j����^(��tr;i��şu?l�+ӿ�7�ez�u��g�G#�Y���|i����qi@��b�A8�g@S�k%��-�o ɽP9`H�m�̌d��itKq@y4��A�9�c���Da�:��h�"х��EN
���Koxe�(�j���������a������m���?m��A^Tg!$
f��;@�=�GB.�+������֯
[s�C �ϊBn�����R��n�gZ�5�²m+r{kh��~���)�s/ӌ���/�S��b-��P����V��#�sL�i��E����v�:7�g+7���iP�����3�;�ݻx�4���|�?a6#�Y����)%�*�!z1����K��-M���D�a�nu�a6S�������% ]ۗq��"<��H2o�I	��W�c��s��cr�4��HB��
1��B�>��]NZ�R�ĂQ����T�6>r�S�Ż�����U��G X�ub��x�٘��t���� �n� )J�A�B5�+������N(ǰ&\��r0��}�rU�M\8���*�|�P�_�t"�r&�I$b�Y&Ť2&���lL�}�l�O�HQ��
Rr�~������`�Ҏ����5҅.$����*>D�^����Ԋ����,BT��~S�
�����K!K~j�w`� h[{�)���
��#�Ğk�k�B0V�;��U��e�I�୚�����:���=g�Xp绳��?�A���M, �<~���a��x%�S9���3uEtO��UN���s��BH�dV5��g������G�}2�Xm 2ЫC-c(�e�\0�$�q-s���_�),!S-�z��H   Ȳ���{����X�c��-'R�3�E|`�Ԭ����r��H�Z�~�i�ls��Q(�Q���`L|B0T���D5�Fq��@"�{���+�HD��X�PGx�v�w�P�Y�&Y�qLǳ�f�T�?�4S[��>�9�o�X�����jY��\�g7�Ǹ�"c�8)^�󲏤F��+�[;����0b��UQ&�i�)��f:��B?�+

����)6V#�8�;�&3"|�,�D��M���S��Y)f�hx�����a�,�澶�P�n�abɐ����^�O�ؽZ�mK[ �.�4@�o-|G�ħ��x;-\hf"�>Ǫ���'�4�鰙S�+V<>��L�Ω�+��4��ޓ���Aw5�k�����_�������\��/g���A�b*u�8o�w�Q���+Q�h��5�d���/C��Ñ��~r���X��XLw���`cJ���ϐ������G/�w:�4|�7���u���{�վ�b��0�o<b�������� V-�{{z��(wki���<e�$� �Th��s釆7�w'�'����\�i���_�}RA2���m���#�����T(l��1�|j����#�n���0P��/7�z0�S���9˝��̆�v��=�F�:�	 :
�5�� ����{C&�� ��0�+B'��fނ�� Yo$�Mn� ������C0��˩�F�GP\�6ET�j�g�����������,��Yx�6��'��n�,i�F)��#�D���m��`Lc�M�ܳ۳�Uz��[/x��]�PR�H� ���;?�f����`ƌ�7����S�L����0�Lb��lbq�^������8;#ԆO�d�U*�G�X$�����ʰ��eB�������jm�ת~�H;I�&�0�f��d|G�!��zܣY�o
T�γY*��=Wc�䶛r��Ћ?j)Q�'ER�����`i`�.=ƕ|M�h
l'��+��`����$*�t��̀�4^�d<��l}�Ol�%�����D��xc���}����q�x1H����P���i���A<��������QD��k'(8[9��dTb�Y B���NL�����>��p�b�ZS���(|?%	�}��ʵK�p��w�ߑJb8�
쒚E�Np<��4���qGf-��k/�]u����fg��Ξ�+��a���qL�#�E�t_A���!��clO��j�2�"5H���no�<��Me�dza��t@Ů~��5,�[�*t��tI����� ������^4>�(�6@q�q�E�&;�TG|�w�g��¹�H����Z�tvJ�3���EȷII�`�@�t����GϟVN����l�.B<����%C��k7:��g������9P��]`��v}�@}w�j��*v2�ç�81��XcX�4_��,�� ᣮAx
"}�t��A?�[��>��|���ٹėx�ދ��]$�>�m���t~��f&�i����+Y�{g�C:�v��Ќ�@\,�O��A�������DPCf8�8���7�����U�j��h�
��*��+4���0~R��u3d�Bq��wr�OJ��*��"���#�W*�;{� H����T���{g�>ژ��� (Ù�oxA[O�b�	h�k��$]�p٧���u������������6�(q\.�W���	��Μdgg U"dwf���XL]�J�f��Qܺc�
��MZ�߯���d0б�q��Lh�{��(�F��Ѯ}��X�����������ނ��-��H3��#�*-���	T�
��L*�P�愕PZ9X&f!�t�^�=��$M4�+�՞���ݏ�`� llkd��V��ʘ	�0)j�"�u65ۥȷ�P��D��gac��C��X4���퐰��<������X%��>�/Zn��&��S�^��x�z��T�������9S�;�aqb�f��(/"�|a[xm���s�y��x�Իfu"1��/|�'��cI�(��k��*7��ج��H Qܫʤp��;p�
He�l�z�P!����U��(����v����1^�h�u�#4���-&_baނ����l0�v':>�RT��)�-����n�!*��
��c���}U�68�z.�-��ᳯ����\���ZN&�A���S� �M�	�zBl7:���X9�q�P�!(fv�L���@C��w�(~*����?9�C"4,e'�Q��y��Ap��D�8�o��VGS�9�qooTX$pu��u;��#q_�s���8pij�7z-�/hMH�Hg�K�^��X;��Oy���QZP�ث#����n���5�=�E"$�OB ��P&e�4&`�g�X]��%���w��1�#̽�Ӂ��6se����,}4�ҙ^�1�_�l�Mъr���Q�l�ڕE_��˃���|����a'�8��kh��0�$su�}�tW&;)���REn�G�(*��\C��.6r5�I��K��_������m8Ƭ�����!SeTͥS:�Q�|���f��1�cLJi9RZ�������Rz3����,��jP~
�����T2e٠�͎�ZT���MS/$�	_{�rKt��1'��eR���z����R����>�'/�lSl�A�_�.�!%8M�f�[��Ȕ��nc���xV�Uз�x�C
 /�^�׷����*A��_�S:�n��
�����	��\
ݹ��U�eD�?����AO��*���C��e�~9�KG�͘�+P��I*P�O�ĉ�7U(��!�����PÈ��@3����`Wu�2}r��|t���	됑��qA�Ľ̚m!��)��"z �BOI�/\���yt�*�t���b:�z[�`q�P}G&�С� @NL�!���d�[��^�:i݉�;v����H��;N���3���wџw��d��ιP�l��ji<V�bd�PdqzG�����<囮�O8��Oo�e+x:+~�th��qX���g$.w+�2�ۉF�.�֥�]�F�t����1�0e�q��́�VEŔ�j���k%p�Γ��G]��iz�'�V��Ya����گ?�[Q�\��d��yt��g5k���~���'������ͻ�M��̴��e8,$C�ES�:3��;�(�yH��a/7��B��U��{��!Ld|��҅Jye5$�X�`���"P�"U?��c����	��U�p9��Q	�@��-Av��`��`��:d��x+�)��[f�rCeA�����׮W�֠"����@nhր
"�����R+m"��sm�}��UĜRO̯"k$Ȝ�փ���0�� R'��L�|�%B]~-�
��������=��[4�����z�Xl?�=��vg#�WP��<ˇ��/�3(t�ם�*��X����~ud(
�ܸjt����
�/pfOE"�����r����� �֌�%�F��P��<����p� �փ���x��]㞭}%�
M������<����v�)9瞔��.d��#PY��)���V���U�=��#k���?�=���g~8h�*hj���P�7�������'��B�ծ]FBKꂤ*7.ޕZ��5�Y�IQ�,ʧ�.ç���.֦�����(y��W*���8�����A%"�P,�����uX�6��C�H�P����F�`_ײ>aҤ}`�G�&�$%��"j�-�Y��o���[�Ȍ`B���Xܸ+c�����~j���C�Dl֪(dR^������(�5&��g��ҝ��ܙ��y��V&�[�k�ޞ�^q�EL2�8ms���ǫW�$�%iJ%&�־a����ߕ��Գ���bΗLP�Z��订�}�ފ�g$�ػ��i9(�����
�Z<�i.{m4���0^��Ew�i��e_�Z��|�@d�7v�5�e����[�'�UU?p������U��~7���:M'76���N�\��a�J��Ҋɜ� �6T��G����V��v��OYs�^ح���Na5ʶ��mf�Y����G�Ne��6ª$���ۺ��z4�Q:�I����(�=���l�>\5m1{�j�	��@.6���j�)=��_�k�b���Y���{&��(���M��苏���p$����U!7�x뇞M.��ް:c�1�Un\iZ�%t��6'���	�cy�C�D�R�#�%F�G�OJ.f��v�d���O �����Ôp������,?)>'����J�^���xQ �o2W_�X\_Vb��r��S�qل�]%�J�'-{�;Z����\e30~{ԉ�sI�Q�>[����G���b�y5�>�k��I,��-���ST�!� ^X�7m3��骷yV���V��`8Z��Ʃ�rL�,y�F����BxV�D6,�0��O���]�V�%\E�I� QW��)vѩ��
�dЋ�Jb.ط5�PO�$wPy��TI�����#>XE�����7����8�]��j����e�{'�b��5����#�5�}B!N!�>�Z��'wF$?���;��úQ]���!*u������9agȋ�!O������0'�j�QKu*�,`{i�깉��؄U-W�.�k�C,a��Y�j�k-�r�Y�%�0���� �>����}�ܜ:����]���@��Cչqc�u����/>"Cm�0\�b��6��8*�b@��[�'Ϭ��)��XZ�qQ}���Z��z��ő,\˯pvC�����+yN�S��
���S}�vE.��ͪ!Z��Ȓ�|TA����,{7�F���f[tb|7j 	a��]j}�dN���wX/����x���N�kj���A]M���Ym��9���N܏|�J��σ^��-"Qed
X��9OΘoo"vő�o��X��	xX@ۓ
�!�P]>�Y�̋�y��yFw�0}�� h�������f"�Sw+OJ|O�̨%4���&䠹�Ix�#u��� �����o�L�!]�9D�*]�JURo�)���T\q���?w���i��|�"Yl�e���d�N��{�����)�i�w茣��]��wU�r���_���e׽���뤺|y�R�h�o��z�`6!M��>����;���Z���25�yT��`z}X�X��,͚��A*�������p��cn�u�s��P��cD+]Ǿ(�"g��۷6���3�@��gQ4�F��w5ã+�����:�;߷D0��'n)���H�f�X��y�]����-���L���E.�T�����D�o	�t4�����ǳP����&�j�%�=��t�|����$qC�Da���b����nP4x�����4{.�U�ϼl5��9�G�C����Ԋf(��j����	HoH�}���;p�)��Q�|�d��m�݌DT'_��[��)�D��������9�Ez�����y���z\е��D�	Ee��pni�zy�h����Bٱ݆��L�ܩ\����$� ��
-g�f�D_D�]^����t/!���?��*�������QM�So�]�E	.w.-ξ�r�Z �b��8�����5�,�|V�T~�8ʳ�^w�������Ew��۶% #�T��i0+��`HVW%�KW�]3*�U�Bf)�!�o;ȡT�* �9��S=͙� OE�x���k8#��=;;	P�F�%@כ���h^:�2š8!�5�����fYq�fc�Y~��+/�.��g���A�����Axh,�r6.6LgH�t|�J�x"_�KNqa�'.Qh���o}>o�_�_�Z�����*��EK����N�8'j�2N�"� �{������}��;x�՞;��x�~   �s��̦�����Ot�?L�� ˋaubv�!v��;���7j9�e`�·�P��8.���-��9�s����
���R�a�Vhgನ�́��O��   �*L0Qa���|�|A��b�� ɑ�@p��6���:�*�'1�"��C8 ֨#8��y��;���B�ل'�ob����?Xe��C�����Jy��	�v�7:��Ȉ 
��������P���|����cE�~����?1�}�A�aQ����Ɗa��gW�W9���|m�dIή؈%���`7��|����E�\��q�E����c���P�(�˹�d�Y0�Äؑ� Xm¶�
B��%�!�_Do�SS4_��E�.�S�c^�i�^��ۈb�dV�TG|��(l>=��B(�����\[������m�{#����0cp����=w���RW�y֥��L�{z�Y���� ��x�(����Hu�q^�����S̊��Xb�G��j'mT� ���5�������̩����r}4����JD!c$�<;9o�$�P����O��wK)�Y��L��+a1�'H��]���������U-#�k��ةR���卉DÙ4�	e2/��U����K���S��v�v�]��<��$��s��bY����ԅ#o(�	S�/��
�Ɩ��	OSR[2�3>9=_v��8�h"Pa�D�J��A|��m�<��P��(���i巕~�2S�v"Y5`�]b��D�%�Lau@.�
����s`�����=�
�A�٨�0T��r�VǺ�, �ͽy�f��q��fpF�Y>��C ��T&�I��j���etTRX�0���%؈�@b���J���F���\�Y9@�>]�v�p���l�o"�ew��vZhQ�����Y�C��&�u�"�@���'� ��8`0}:��J��CrB�   B�M�i�m7-m��Q�N��A������'j��X�j6ͨ�˾�:�Z9�%�]���M�f9�@�q��(wD����Et�pӳ�O�l5㛍n@xxq�lvoJ+�*ںυ�b��uw�_��8�^�vf����uUl�rc;��ø�=�jG��O� ��<�� ���k4���*�3�$t��Pf�C��V+)/�4$�1���HzxJې�fq������;��|�װ|�w���RA�I��ҧO�a�?�&3h9l��6�R��L{��tp�0�]�׷<�%X�������[�
nj�h�h��� �������Yz�S�5�<׫Z�E�eh���u#p�_�ڸm��0B�>PO�I�Tc�π�J��<A��~��v�CC�q��G}^@y�=�N��1-������b7h⬥�[̒��-����2k��0�s���E��R�G�P�_b���`�s�j��g�u˵3���ͮגה����4Nt�H���[fb���#���R���_����_�7X���!b�j&��JFv3�w������cD��� �J�����n���X��@{�׼��huM��[`6���A�f����q+�P��p����&�I�'|��E�=*�tr�* oR��5�Aȩ��*q8���a���k��A���x���7l,=���S{X���3�܏�]W��r��l���p�x_�W)���[�g��`�Ȁk�/7��⻓�U)������3F�nC��L�%�lE1W�K�Qrb�ey�,9��K��y�v�,vG*gG3�m�l�?j��nJ��(�$I��3���̕;j���O�~��4ejܝ����~X�WD�HX�6��*��nE*����k�[����Y)�[���4ʼ"�_�3�J>����H�hJ,��c��);��uY��)����A�/�H�ԡ2�b�DR�(O �n*����c�͖�k���wՊ����E͝�����[�n�C�?,�#�.��o(�8m���,1\~�T����d�KF�ޗ��6o��u�\@4x�"Z��2�R�G @�U�H�H�+Qq=�Sp4�Fg1��.v��hM�~��@�����}�"�O4�S����P�P�Cb1���߼:���"�s��;�K���!�e�lZx�,����T�t��3F��9xw���-��7��-R�q���?��0 Ǯ�z�$��<���
���:���{��Y���uh���J��� ��L4���Mף7>�<d�lL c|)	�|���
x���}�30�W��P��I�D��w��}���e�X�
��oc�սT�s�¡'~�t��:��In=f}�ZbA!!�!���ޱ��%HT�W<kT�L>�,Ei�"�3s��=� �s��;�<J1��q���'V�t���\|��-�lF!�#��Ҧ�jz�	�s�In�WG�1�?9�=�I�'���MH
e�)w0W�g�B�<����� T��z����˫�_����j>��"�IlrLe�K��cB��)���+QN�Y@�F^�Y"T�h�?�u{%b�����(�y�-Bm�NuP���m���.����X*F{Huuۤ�r6z���.���@��F��٣h�l��K�]8nY�bS�
���;�S��h:
�z+4� � X��#LYBhOҠ��Y���M�3�$�²��p)�~��Ƭ�%�΢�g��DB*�T��K�t��
 �ܹҌ� Dz�*y?���R�W��$-�&�w��W	���
�b_ps#F���]J��ìWb��	btb���{��/��J�q�������{��ʉ�1����wh�,�b z7n�,���xF-U����^3|�&)VXT�\����q�ĩHl�_���9�;�e�ڼ��Mk�r��adWJ"*���f̏x���-ypv-��t5}<2��14y�Ƞ�� ^�Vʯ�: ���j�$iH�#��V�P�Z[k�&��	�E�9`�ٻV��殯�����e��6C!L�K�/g-#�-d��/�Y��+>
�Bs���Hb��������BXݷ�OľB��\W�A�uZeAt�F�/�����is�Ei�mR���2�e 4�4������M��W���r�ZG��e��Jre�a����;����:�,�*s��#�J�D�< ��Cy���y�ԇ���S�B^U�0唡�\]�v����V��2D�)�.����ix-�8(�Հ	�v�,��w+ ������ų�ϭ�PF�9�x6V�W#m �Ī�@���`?�.J4
pP>x��)���
K����oO�ܭ̞ʳ"/�lQ����,U����;q����ᯚ�V/aF�Q4rαN;֝�]�_�](��4����NPޟJ�$��}�Y��(s��	c|a�<���h��H.:�yoS��GS�*����
��#�4��֑vq�����G/�n �Ӑl+[: 8�R^|�D�Y�=~}��k�v��\Y�7/��_EŬ&�3�p�B��,�t���F�+uM�E�2`���(�\n�˶i����bo<$^�?�CR!ͽ��I;�����5�����ϧ'���{���O�<ܨ�z�j
��I�2�w=��r
�΄���`B���[�K�Ż	 2��R��A���.x0�M/bcs����+l7u��b['�54��M	Z����s�yi�BD�O]��YW��̮���:1��ȁa�Z�C���y>8��K����������l(ujQ6��H�y��%��Yӈ�θ���N�ج�����]�/Q��R��YqJp$���N"�V��+V�AxV�[�[<�{�oX��~���q� ��OE|�`mcVE�m�� ��#By���d�y������MeUe��� 7Vx
��l㣌��%c�(E�g�x����:�ot-{LS���!�|T���7<���� �l�x����){]��9�)O�"��tJ���Uuy�pxF}�������v�b��|�S�@ �c�;���f��p���^��m��T����_��X:xof��Pq�A]�m���*�9RA�H|1���Z����lYݼ2�:��o���k"XSԅH�rf��~�_�p��W^%�~�<V�2�E7V�)Ҍ��谜M�S������?♢3S��|�:�L�_��6A���rѱ�/j�|�H%�'���@d}���?D������eW���?�+CX��)E�<$��8�"h�L/�&���Th�s�ݔ��|T������?BO�hVB��0{W[(ˆ���t�ap�B�ߕ��
�թ4��*+<!��=�oe(����$�.9$g���HL�-%��Wpn�EW{��ÎR�-�7��*,Q[ވ��/W"�t�)���)�b���Wy`�	�{�\��\kU���,�$�1鸆[�'���u��V��yl0
3k��:b0��!��D�ޫ�@��8����9� r1�;EL��S��y��-�͠�TEvJW�M^ҼRɿg����WG��ŽthW��Sc�=�w:�` |G"����;ep�̀B��0�X=Y�?lg��v,3*���ine�wDѰjLdĿ�Y�1f�h���s�=_5��q7��n[�NE��~	�QP������t
��̗PGS<t�Sk�%�FP������tw��|~59�߈������?���!�h;���s��)IE�z����0$�k��r͡�e{: It)��㈠�A�q0Θ��n�)��Sȉ�f����[�F���Hs�+ø��(b�Ϟ�3	x��m+�l���KZ�k��?�p��<6 H$>��z��ӟ�6GuIA�u��L@<���'�/��X�A���ayX�1�2�"�m���VYW���ׁ8$P�I���w~�x��R|!�����D?ѫ��+����vw�6�C���X�A���i���D����Ƭ��D�3!+����i��BD��Y��J_0��tA��1y��f�lcf7�ƹ�.���0���_q8�(�������F7ܔ�!�F������d����#f'kM�ׅ4�U�d�*�!V���-����!t���<|9��T߄����j�jG@�C|�i��!a��C��g;1��kn.����t$�Q�%sJ�Y��V�
�䯉�oS�Q���F�V��Ҁb��f�ʤ1��K��꡾�8s��0���F�v�W�ͨ���m���nA��5X���(7��Hu7n]�n!��"¯�S�~��=7[wլ��S�t g��뭡�����\����"�r�S�1%%�l������څ�Erۦ�m]��n�bD�%�>�:�p`�'%)�΅��l:�C�x�f4�p�"�M�z�xǕI��S��ڽ��x��[�6X�� X�G$?k�#�00����<U��0_��΍>�`��K��JGH�D"��p���2A�Xdb�D8��4��QG~7���	 R�oM���[��k�L���s��'��!��`}c.�zє���_�hǷH��E7��ZQ�����bLoR��<u��a�q��]
�í�K����xjo���S��M��O"��[�|$e��R���H;�_�j;���Yp�c�U�3��i��R<[�lڻ�3�]�@�5=��3���`&C����i�Sg�*s��£�g�Vh��b�Zcs�X*����7L����U�Sk�=�Hj�d��U㷞l�%����ͩ�IP�)L�0�v�ͨus����@��^8<�㹮(�Y�1�y	;]��yh��T�J`�f,-%�4v�P�B�-=�����NY�~N��2���t�t<?�SS��J��\,�:t@΂���x���Y��'�-"�ĵ����q�J�S;`��l�=̺)��Mއ\&�yM��Yg����,J��]�z�$}��Fh�c�6�`x5u<$�&�ϔ�UFg������ !��1z�"U�4cR�
�D]��	�
�8�Ju�}d�O��4G#��Ct	�}�u�-V�2�H8D���u��<���Qh���/t"�kEo����ḛ�8_,,^"�5Ϛc���I`�A�E׊��L�+��F�w/��z�������\�qy}H%(�Y!���l�N�� �0�⢔���9�ZY`%_SD=F��GR����j�~���Ĩ®��88�?;t��1�:ȓ�F���Lܜ,>���T7"��ͼ
```

**💡 Solution — `images/pic-person-01.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h 4�   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        � 5mdat 
&e~�2��DP AP�9o�t6_���B�F�ϹI�%de�>�yw��/��ז%����@�^�Ų9� ��
fk05�N
"?C's�{�C�i�T`�Ҹ�� I9r��袥�S�U�:[֗<�{FmD"*���� k�q���BP�.�+�^��k���Hy�5� `������;zbM��_|���*'��nMd�գx�i�Y�'L_HK�b�;���г�Q֫T���Z2D�X���0���6�²,�{%�7�p�g\gn��O1�1ai��-�6-!)on:'��g�1�.�E�o��;� X"���=��"8(5���?j�,��i�WR0���M���2�td#��/�(���1$����b�3�:A�3�%$�&	��Hy`���y�V��ʗҊ�l�Y�[���N��wY֗=�"�X=�Mӂ�!�&c38r�2[�������UO��L���nA�?AK�}���k��͸�RO�Q���^U25�Ų�~��t{I�GѵU}3��f߼�=���G����sV?<�me*��~�<�bl.�,���
,|���a��+�'w_'�H�����'�����!�lc�HA�#�=��߫������ɟ�t ��@(�,P0�o��c/�Y��/���EuK,~6�����P1>ӵA�q�}}���@�U�!��]V��c��w5౞��knW�g�R���l[�>�.��Gf���IfG��ܕ�CI{:x4��"-?������u �Q���"�&�I^����u7���o����Y�-YUԍ1��7�5��	ݹ�fП +&_�=|���Z��aŎ�-5�6Q\�ڢa�[��h�$�%(�(���z��'-����\�;gs��33��`��jp� p�.�H�������9�&�ۜ��	R8v�����v�}�I(���,/����?� ��m>��<�ޱ�r�@�7��Q�$3�z� ��eV����m�ɮ��l}�i�{�a�=+?>�%���U#���^W?O�9΀��<�$pֈ�zq��+������]7��t����� p昉�5���_����;��K�����g�6�<DI�͆a��bĸ_Uq�RvÙ��0T����O�_җ,L]����l�ņ��o%�;(�TO����|�'�} ��21#x܌�k���[�#�߯���L�_A��>��R_bq�bd�i3�����-��ڍ�tV\5���xZ�b�A����:[�����{>ki5�Bzm�����2xb��*�O�f�Vj����r5�Or��d�,��F^�\fw?�`��R�1@�a�<�7.���XW�ַ�׶��tx�`y��;��Z�v`H�@�G��w� �����n0��B�����9�Dnc�	+p�Jx	��¾"�A%��(i�u�sB5��Բz��_������;g^L_�[�o|�"���﵃Z�C�}��[��2�~�w�dQ��0�.nvA#�&.�)4@�";!��V_�|*�0m���	~F'sܸ�-C_�_����ԃ��%����*r�����f��m��H$�������m�s�ĤP�xu�\�o!\aS��Uq�w+��\ٝ�rD�C|G��z��q��J0U�H�&,���:�z�n�Zڶ}�u����m�ds�
Ǆ,<�[l}7j�5�"�T�	wQ�Ŀ��j��С�u�-�G�D��B�'�����Ʈ`�>)>�_��e�~6-֋��C".69�W@���'<��%?6|H�eyj�Y�>�!���>�6���~�<�~i��N7�Gp�&�'�z���uWC��2����[|	��T]%�#蹳���<�%�I�\�]b��/v�ޥ^[�;^�֎=�I�t{&�C�FK2̨lo�3�+��z�.ņ>��Gؾ�(��)橥��"�Vy�$�q7�-���_C�g��^`�Q�2x��CPc_X,�ik�Z۔4M�T�V�nd`³Ivys�R��X���՘�6���<��r6����v��h\�a�E8�P��R���~
����_��c�=&�	��{2~�5]�3ayi�l2y���_9�~/�,�:����{?"]\Z��M�\��/�N'7*�Gh��Kz����oޘ[�-�[b����cES8lG�R�G�K	���!rd��Ъ�x���A�a�8����o6hk9V�tqx��`�&F��s�@],�?)���T�1(���iu_����C��1�6w\��[��j��w�fВ:?A�V+���ͳ/,IlA�eP�N5@>�W#����Q��G�������<<��-wn��At��;n��sO�k�J&�au1���B���8cx�����"�ʭH��>~F�����&���,2l�ܫ�鏏����.��U\�����p���HY��Tul2�+���@Jb��	��)̓��H��<dۈ����YGk��ϵ��G�:c�	����L2�jo��0N�6=��%����ݣrp]�Gy�r�{�q;DT�kظ�X���n*V:�fi睨S��Mۥ� R�Y�[T䊿:J�]Φ��ɠ�6^�ۭ���YbJ֤�����(�|[h�P`BC��p���p��A��"�w*�����i����y�Gh����8��0�E����G?D����=[�H�9҂Ν��@�9=1�vt���@�Sγ����Œ�D�8kїa��ϦR�E�~1B�7P�ޕ!&��/@\�t%#���d"�1��a�@�M�{<Ig#��]a$�ȴ^�H�[Gq#�rpՠB$�~lڽ�����A�0ۼ�vĨK,Tv� �օ��&��WuX
��C��8�ғg����V���b��E���VE2�Kȸ��"��.\��Ύ{�̬ bw;'�3���_�E��5����Q��� ��^���p�,�Α�O�D�a�h��Z	�^ZJ���S�d���C~��(s'��GA�f���
���
�s)$oV^�$���9,�H�ěX:h�=}	�ܒj��Vi)�6�
�a�W���0I�)��?n��ٚ�/�;��}96;J�����z�C����8$��-�I?˾Ve�4����ÌE9�,��ׁw	\t6���tB��=�_�ض�_�[i���`�� ����%��8��o����S�r��qZ�.�o1`�]V^E҂��^MWL| �b�@�HO6WiV���SW<��0	U��!�X%Ӏ%��	TngU�[��-��р����\b�)��7��*�X�����?�9�:.�7��fr�l� �!,��{Xtd�]�X|,^ZC�lO�CA���`M|���ttph�<؂���C���~K�GB���Q{i%^{P8o��.7ƴ;��B��#�qO��0�/�U�̅��nq��ڝq��P���V�.� �����wS=Nh[<.xyd1x�@�==�h�6���Q�D�kJ�?`��QḖ�j�+ſ��#�����F:�� k�A��9���23����˻��ӂ��rKl)�7;UѰrOF�?�EZ
��.�g����P���}(�+�i9��<�5�_ߑ�k)Ϯ�w-��ۯ�"�wo��#�Ρ�,����
nO,�Î��k���FU�̉��DN�����@	�����<8�G�p� �[����0\�b��ޘ���6��Rc�bu�Sb�ɺE�K��Al�� �0M��,��d�r�;�Aw��ՠ�~�l`6�Ϭ^����q���6��dn�&q�ߔo�����K8�mZ)��ҋ��pQ�h���~_�}M���̋� �V������$��	!	2\�Q�yw\vz��h�-�������e�*����V�Gy��� ��Fs[�U>?́���MbEG�j\�ρ}��u�۾Yk�y*��ѼykD�\nG'YR�����!��m7�6'�e��Ӥ�Ic��q��h�I�(����3ߺ̀P:���n�̂+�f��܍MO���#ü.��QBV��}�4��#�	'��;
���B�i�x�� O��-߷��#*Z�B@(��l����z�G7��}�?�^0���L����}r�p��8dmr�������xh/� ��+'��g+�{3Xl*>z���P��e,]�2_�&y�U�c?h�`��2�浄�ae�1�0��_�`8�с,��_C�0��j��h^sj�y? z����Or��7�8�?UD�����>�w�^Zڵ.[�L9����C�\�=�G���h0�_�Ƃ[]�i�c��V"����M�a��Aw\��4���.D i�_��xb{��G^[�4�%��.L?�]pP{�
P����?�	�+TG���o��t��r?̠�^���O����� ���V�f:�
����n��BO�����p���b��HU>?0n1��F=�_��3�W�R����CKTI�b/��n����
*�|�`���qq�k�	�3Qp���z�$���� 4���-�V��4�O�/�9̥��
�����L��Bag��ُ�*��{cxf��Z��� �_C��

[vw�#�Y9���֖B�ʵ��q�	��J��x�s5M���.
`�eC��J1�輻P[W��l��/*��%�B�E�١�V<y�D�����3����3,��C�p+�E��U����/�C�ӫ�,m����/u�`�w����|�H2�+ a��㍫})�J�ƵE�62wGV/�	D��Lε~�p<`njSYͽ��J��ۥ�m�aLݑ���4%{�B��~��	S����U�u�d� �l�oӭ��2�n۱$�Z�v��:'�	ȱ&�����ڻ�'���Dc�f��A�_�����C�U��~���\1C4�!zveA�xc+ֿ��HKs�13��{q�>��t����A+��{���]'I����E�0�וIn��6�K�)()�����sz�0���;5�O�����~�$��}�A��!��S�\���swj��� ���9}�sy�!E޴s*	��)Ӡ����4��яv%�g���L�`�\����GSW�qۚ ����z�6ЃP\��N�^������u[\��G�\���6�n<�1d$�@[ W�L^2s���>0��ђ4�e,�4�����7���^�3��&��KQ��<'tk����9�)J	���!x%����ʨ������/�qV� o[z�+?̓��ݦo��\/�Fj%>Ax5+��5�He�ݒ
��>�H�ɩV�%��ԋGj��>�����d$����3�e>���]�&Q�=c�WV�*�#���^������j�Qb��> �c��+���.p��AiZ����G�#V�t'�?�~oc��=�y�%�r!2\��!ꭰ zj��8ib�S��>-y�kZ\p4و�$dG� j�g[����c�����Z�֨ ����IӂZA���s�������ʋJK�	�1�{͹LJ�-yX܁]V��):Yx���y�B@eܴռ)�h@��4wXl�.N�R�@�~�Z��~JP
���6j�\o�u�&C�U�5έ��n�V��>�C ��sF�쩠�$L�08�o�f9LN�"��@l�L��e�zo�ȄR��}D	�@�d�`=o��qȂ���Ja�}�S���s��@-席ъ�����x���g�CV�Đ��*��{�p�n�.�2^���j|(�!��r��=wmx�%�*��0�$��I�F���Ғ�8 �g�`x���x��eEe�zw�בgd���{B�uQB�co�Ɔ�I/tpq���8�������v>9@��K=��M1�5w�D�
���P$�>����Z��V;o�2t�ƴ���%^RWO*��y�Q��D��m�z�w��2Yf�,?�����e��,���tжΣ�����p��-�]��_҂3r�e?��@�UhZ�~�ٽqǢ٪��z��~�e�TS`r9�ki�y��P�c�n�״A�v=R�c��n�=|\�����-�nNfAe�: �t�P9=�)|ר��8d�͖�(�Z��?[ݖ�;I:z8֫OHb��9$�FC�l[���,g@1�Ȇ�7d�3	���s�7gzH]<'����}j�tv�C
��t3@��O梋�l�xl �yg��Oɗ!)�+s���&54�M����*�1�,�85�^0Jdd��}w������A�vb�{]~jml�״h�Rm��9�ڢ���1�5IRٚ��$��~�6G�w��8.� u?@Eq����mw:�ِ�˯̢x�X�/�s�b�Il�~y��h�L�|��چ����,E,�Nt�C�	)}i�n �S	Ӳ:��7-`7rkW�q�-Y�H��׽�ᚓ���.��PAT�VB  �|W{��gT\�db��ŪE����"�]��4��Za/'���Cz�8���fXA�$D�=�e 6f9EM~�Q>����!�>U�E9fK�Tf{��/B��v�K����}���7hRN����V����>�yN�6p�p�4�"�Ëo�YsG0�L[Tw�LI�7q�şWT�[��Q=�w�w����+�����B{�E;�O9��BB���U���!~0�w�-k�s��<����l��P{���uOv��?������]d��n���D�����,� ]� ��<�� �B����x{�_"࿨U��� �xY�I>G,��uIo�B�>����Oc0n΢[k��C���xD�|�h��g��g.�b6��Q ��>4��9������
8��m�����e	!G/=����l�
4|�M��������}�T���T;ݔ�Z����,KA1Q��&��<� ���2�U `��t:n}Jg;/m�P�r���4%��O�[>�z���V��U��!���x^���3K�9�-,�o#ۡ���@��W9i��О~�5�=+�7���W3��[g7y<�\�����l8��7�gh��U��!z Z����F�Y�̋L�@��cB�N�`Hi��Ut���0�R��Qxd4�%w
L�o�ܐ܎�FX��ِuG�b�>�z.���b*Ĵ	_�B�{�
�P��
�DJu��E�h�����	j�y�����fW��W����V�3!z�8�.,��V�Q�}��Sx@ C�|�� 
��6�R����DU�7����k�<˙p���W'�iMy#�%�Fj]�~�j��/L�k/'��1�U�0�u�nv���)�>��̸��B�8k�J��[q�����)���\�%�~Ėj���3�5�u}��W�c�KѝΨ�qʾ�D7���;�KJ��tOi��Ʈ�V�؝8-}J,�g%��z��E�%��)��ޜΧ6\�E�Z��O�����Z`I�.�!�N���0�+�dp<ZQ4�>�t���-�����Ƶ;D������� ��~4�A����$�YrtQq"�|8 �J����Aq�hN�ӓL�O��*�uD�K|��͏�݅Jo���V
�(&������(Gը0�mI�C��E�G�f~��P�Ⱦ��R� �p  mEI8ÐX�����uŤ����=�u�x����U3_�Ik��-�f+�>>�����z.��Y� ��i( ���N��V�.W�2�h؛֕d�"��7�b�H&��v������0���V%�%om[B�nH��E����)����s-�/l-�qo�x�	0�F��U�bDK����3U7�x�=�0oF�F"��
OI�O����[��ځȵ\��v2��n�{S�X�zp!}����lRP�_Wn�Z�����z�oѸ��V�F>W��g���Y��ݢj`�]7���dO���*Pi�J�����6�f�����g��}1U�LnQ�@j�[]q+z��jz�����r��UM`���X^2y�8uбj�/���ö9�Gy81�T���e%c���B#$����گ]�Hm��i��a�z����$��Ǚ_��*QZy<ƶ�v�$��x4Z���	~�Қ����;����	M�!/v6�l��P'-�o�K	��\"T<�Q��������������'D�����󂰠SP�j�=� F�k,O	]�s�K��s:\[�xȔ�� "{I�G�^.�FD���6�Fm�u�8vbf2��d�T�p�B�S��҂u��v;z/�?H�G�)�h���8�������p�r�/�I7��D��9^*��$���є�]Pxˇ��+ǔ�F�ΆƲ�C��]����'A���c֭N�Z"�dRei�i��W��9��+�T*��A�}� �� 7E���Ha
H�N�ܒE��ʃD1e�VWH���U��jUblm����U`�����,�*�>�W�R#\%�WY1�G��T0�V��x�(�����a�*� s�	��C�I��I��u��t���2�ԣ��h.a��jR���G�ک�-��
[>�����ٌm�Q&Gл2K�]�A���sX��Ȑ'�ǋ�ϧ���E�?)�-�˧1r\��0�N�9J �!��J.�FX�OVC�߈T:��=���U��2D��i���%��&h�����FZ̓��`=��C<,4�������*tƢ�/)2�_o�(
J�"�S�_����%Ş��wç��op%���6� �&!s�պp�\f���O;ъ�tϙNx��>~��&�@v�q�cx�g�l��𽚮T�*����|<�&� �Dژ\�:&���P@�����ˤR�ª������x����<{TD샧ʍ�'��WB�Ŏ&���^B�։m��v�jDR$(�[:�^�M�b)
�� ���,�z�u!�Ko�b�o}�?F-3����1K)3*ͳ��݈�Aͩ�ݠ"��y�%��X�ut�|��5��;8���I�t�Wg0	�C��;�K��U��΍���3��DYTat���7u�8䩉�Fz焬�t�튷4&hII�NN޲l8FZ�Xc����٦L�A��M�����;�8�[S��N�z�\��b7���!��j7|��T(i��s>�W��qnT�-�}����z ��6v	��L i_5�UhM����sę�7�5�\��`rp���^��W�Li-�a�[�������e�S��g@9X��)�ǎ�[��:�f�ȃ2����������u�i�Gˤx��F�U��S�0vp��	Q���^�Kq�&:�~y�tO�6 Oq�L�H�ˎ6q:!��������ˢ��a"0�mS����Ve�G5i6�r�����}|��r����]�� R��<Z�T�1��}��$"�t�gs8�㷆��[��H�!Ʀ�/�P5W:b���wt�4p�,����J��A���1�Y�/�}%6t*Z��^-g�i;'�ɯ&����݆:u��v�ϔl�@)G��bubLf�49����L�ꨙ�i9�$�-��d�N��$%���n5�h�r���[M��nwJ�����f�-�LK�X�w�y��b�#P/�0���Q'�dX��?PB��sW��&��@�ҙ���4�"������m�MA�c��F�4���إ��/.C��,�Z1�8�Pv�P3���(��S�{��S��$���-�<E����aL����'��,��,���XY"�|����o������u��(��K���]i�͂������!=F3-N��(��S��Q��{^�&.ì���-m�+�?���k����	!�g��v,C,�2��� �R���8��G���&eq~��@�}��W�x����4(}(����Qq!�ƻ>i�r*�K �����"¹���f��/��n��rq5�>;/�?;\h��"-.�՞�e�A6���	�m9n�!�b��[��͆ʄ���Ҫ��_#L��N�^Dydݔ'�er���YK��~�G/�ҕ�e�sԣ��p��y^.��7��^h�W׵n}r.]I��WLMžw�@I�悅z��n4u���|-�=����Ӊi�l}�uc�5�b�qHQ�VQ��u���t��4�������	�;�1�S�[�����d��䁒��1�o�Id�{��H���N�Dw�����~�h6�z"�(5y�]�����K{`s>_ͣ)Ϋf
f?�p�]Y����6#��#�o���	I�R,⢐Q��&IkH�}�r�F׌O*�w�m(&\a��Q����G��"�c����Y�|rj�_�N�hN�jo6=�5�@��?�ja�� �w��h5Z/� j�!��֙�$	(`�ܽ�?bڙd�v'��y䣩�G�����[��Oo�®�	 �Q��L�<w�za�@�~�-�k�!{�ҭh�/o�kA=a�ͦ�PY,��' �ao�A}&hc�%�y{y��;�B� �l���E�.{Ϟ.6N�s�l3R���TD��^%���: Ĺ-i�LQ����T�wn��uz�}�Z�8���0�."��;a��N;r�9&V+G��<��
D�ӌ�(�_��F0�~#�G��&���kQ��Ǥ��E�);��ԭl�e�I��0����ۏj���3���p������ٍZ�%�Y/`ZU�
�Ւ��+H�()�n�.vk�/]�(	1!D�X�Y,�)�r��x�{v�'mz��c��s�'�H�@��`s:�؋B�ͮD�8���:|Kޢ�#u�H����7a�V)�J!�z�*�+��9cՄ�=��Q�8�������1����	����k� ��.�V蟯�i����~.o���������A����y�i�l�=����nSD����sa���h0 ��fu]���֣jn 3(���m�m*ש���4�d�f��u&�x
.��i D$Oˁ�w��^ C�ep��s����?N�Af-�2Ph7���[�Z))2�ɝ��f�q���K�Rs�js`��f!��R��I���A|�)[��wO~��?�3�r�
��u��|��nM��oSO'S�� ��a-<���b��m�-!.�󶜈Ho+����ݿ$���鞬������n	l��I�s��>c�p1�^50rZK_ת�P�w�`��<�L���߆t!'�X�DƘ}���h�b��"@I��5�� B�͔Ũ>�^KY�d�D���g;G�s��"�x�m�o�����e���[�l�/��ox/����k��K���-i�/� �o�cO+6a	6��צf���Hô~��3��m3�g��|9���
�G`9ܴH5<����% ݤ�����j��ӹN1tJ����F#�%ZB#}�Z�ߘ�@����?z���b`��1Nv4�����\��~���J�Ȑ2��|��=�VA�%�A���Qao����Y��(d��:9ĵ�}9Ģ>���-é[�aE|Gw�_c�gt�س�':�M�=���
�Oh@gns�Z�˻-ix2N��0� ��rj�h�ȥWT�E�
��(Q�ч�Y�D�"�=GW,./NxR7�sÇ��L;�X�ZD�6���������Di��{|7ֈcj�Mq��!��0&�l�WΪ3������n&}rb��2��B'ԃn��I&P��>�)�p`y� fj�0�n�Ғc�����޷�߼ï����%~���¾.���pQ���n�:ڪ���֯��tH6�p���Rй�4_���y�ψ�2E����Ir��+j��v����4+�yZ!&nՔ���)Fa>��3P'!@���˱���[(�6�{Q�1��o�He�L�c����d I���Y��*T�E�.G/�O��\3)�]ˏ9h�ܫ�����!j��_�^�����J�_V�r���bf��w�yI`�Oml�c{X�i<o��.��6�Q`�- [�Wn�#� ����tD'���$-��r"��ё��{��$&���Yx��z=�������	oő�+]�Ȭۯ��%8�0��_N��P���	g+:�,�X��g,�|�ˡt�{�eqU�ڄ����q�^�ip���<�`���'"�)��^�?؆ß�T�/>��/gJ>�$��:�>VG-���B �T.n�?���.h)�e�T�B�0��~�9�1.]�7�5C�LX\�<�1ǅ��9e���1��]F�W�~��F�J<~��[{�i���'N��w�Q2�D�~R������b!��`I(XG�O��.v}kJz*u�8Z/5H����nN˗-X����T��%T�L�	����4
�0�$x8�9N��� ���s�����_�4	P�P�͏_��E� V*/���ă���ݾN}�O8-�6��9�Q�|=Gߓ����^���;72�uX��L�"���A�S̟^)?�r,��n�W\���B�m��*�������x�aHC��@��C����X1�F3��(6jن�*u������*��L_ӪIH��5����cPQ"Z�N�Š�1��w�.H�@���ʭ7�঻֩����I�CӁ 0�Ǉ�y���{���Cw{~"����F��3빿���Zƺ�q��6	eԢ :��ٷ�{��V�OU��h����
����S�J\`Y�L�θu��O�fe���&!@�R7d�Y�>��*�P`�l�AK��?Ǚ�{Pˢ;sn���B�$�\����[��VW��X�:�����(�F�oK�����i�"P�xy-ON�����a���H��Qj�X�_z`θ�/=�:=�sn+@���Us�ZSE�bq#m[Gq����*v��F��X���	sIT�!N�izw����;KU�h;f��H��E�N	�V>B���6�<Ҩ�(��ͼ�@�YU˕a/O��)dj*ݭ�kWExxQ�����?:�P����W�����>�d��B�G~(�a�r%�%��y	p�b��\!�az$����8��+��0������wiK�%{󞞂h�����Ϥ��@�;;ȅ�O�r�fXߙ�4z
���s)�L�o�Ū�3+�ƥn���~W��@�Q�����\Z��̈W1G�̼�U�nV� DP?�n6w�ΌK��ӌ:�AMw��:&���Go^#�*��ݭ�8��J�����T�f��Mq�H��st�E0̚��'$���Ui�دJ7���+̃��f���GPc��hC2 ���}�6�����0d���S��F$���?��f�>Ө4=�O��B%�7`��1͌ �Bs}K=Odi��QV���}��E*�l|A��WN4f�л8銦��M��1�7I~�.2�!�s芼�ܺZ�᲋Z���'['��3��\zI�4-Sd���=ƭ�9���u��b�����`��c��T�/����F�������ې�c��YAſu�i������
]�J7�Y���K�*� >�-ȟ{��؈H�!/�K/h�a���c�u+`���JuMt9�Jy�]q=t��x5Iy��Q�2М��+��,�n|�����cϚ&���Lp�A¹NeM]�����:��R�z��~%X�f��������%`��m����Q��?��END�5cT�n����+*��5a7��U?�c(��M�T�(�BR�K����o'h�D��ٻ�T�9��3�?�o�dP��.�M�P��'H�W3�A!��@0}�
���L�*i�i2M0���Z��Cj}f����,ʅi����]�=V���yE���Vw�C���N�蹄���sC
^���������B���YǄ��/���)x����7�/��#��:�ƩM7���y.�(_���d{�S��q�<�Y|1{���*��us��vM��n�W��f������i���c��9���0Uvz_a�x�n�d�{��9}�O]_ �;��C)=K՝�lhX�]��P;����0�k�R=L�ۢr�� -1?![%5q�L�ԅ��c����E�ٔOQ�&����X/'�Ve��+�k�rF���{K�>�p*nu��O-��� &;���Q)���f.�m��� ?��L*�y�Z��D^�c��tC>�FF���̇9S��k�!���8����Y6>�8{�/0 mQ��2r���m2���0ޣ~��ۍn
OJ6�Sд��|�j���qr�����yfLm�w;2{qQ-�?4��H�m��U&1f���׃��/�������s��bߐ&�opG�n?gb�l%�׹���}�}p�!igy�5��<ҧ fA�u<oj¥1������Ad,�b/�j%�2�G?��|t,p���{�˴��/=ƣO��<	�<W}vh�Y傣��C�E+��#̕�,b��rWݯ�au��e�2O]���B�Mc�ɇ���y�p��b��d'o�Q�R0�8#D�e�I��us���v����Xu�Tq)�O�z$��?s�Ak��,�h�l� S�n�jo�B́�Lt���uu�A%8�l/Qr8����J'xS���լ/ߓ'�J+�6^�ÑÚ���eh���M'x,�s�F� �Cq� ���M�?�R��E��j��	�GM[��~�YH;��O��#Z�da�v�YMzul���i����1������gr���LX<O)=X<�P$���CF�öz-��,/E���z����Y"D�;H)􉑗��������!f�,����6t��M:]�ھH3�@H�l���T9=w"N��>� ���3q�|�?�G{�hFu|4���n��j��nM}�O�;�QB��4C���5�؃Q<����_b��iN*������I0'���5� ������_����3���M��>o��9).��A��۷x�{i���yDY��-���.�<�(f�ԗ���hӯE�]��C��)C����Ҩw����V@H��ז�3̚��SV8���	4_�F�b����XM�s5��h�i����4W���j=�G���$_|�ul��5�QO��U񝥬0  *�Z���;�u�x�|i�" ��M�����9�qC�K�L��T�`MWd58�K����M؄�H�~���r�i3i���s`��Y6o�P����rI&���ې��$BFۀ�uҥ�0�=_˷�#��5�`w� ���u����8��<󙲊3I9d`:������Z��Bq��y�ϟ3�֧H�QЖx��3�}�isH_Hc*Rx���:�/$]V�ro�Oп���Ҵ��s��\1t��3Z�,,؆<��C!]�Ʃm;Xύ��� ����"�`��n�T�s.�*daqRsu��d�4P�{�uzS�BI��믋c��Lzo����:]�8RU� ΰ���W,�6j��&�k��  R�*���=��K��׳��4��� W)wJ����=�΅�W7��e8�{�<�
d����(��yB�d���z�&%C�Q�<�������r�����w&�5��aW�6.���(*�	��X�{�Z����Qr�з�m�7J �4Z�Xe��`Pd>��aD�a0Eg�Տ�Z@V�
��k/OL�g�$Y�^�TH��^��?����q�<-0�0}6�-�ILQ"���渷7%��d�]Jk�
-�ŀ���_S�pK�g��1J�os��W����>`���[A2˽����������
���>|�^JD�������2��a�!�����](����I���j^�xk����i"*j�@JM�g�n�Rwt�!��e�;��W].�׌���ƌꛒ������şMـ��;�X��Ӱ�2��1r=��=հ�'Bp��T�y4TBC�Ᾰ���[ u��vB;�pԡi �����D|�'򡠫!E���W����4���
a�>�|�B-�e'�y���X�k����fQ��e����v����)�h@%���N��4A��E\�')��=��I׌�I�s-� �{�s��m�,�����g��w�io]�}��>K�(�Nn"��ȵ���Cp/��@(MA�'y�L�U~����D�[�._9\a��$��S�_���˥=2��߯2��Hg[����w5�~ޭo�>J�O�&~���2CbK{�^� ��q�t�I�gS�l`��%�Ę.nk�D?���+=���+2�R�>����6��`)����3F1�Q�o����*���9m���om�s�7��g�HoE�I]��R��B=�d�	�8�R�
�4��a�"hI_�W�'܂L��Hy���I@��v�@~A�j��?�4MG�_q&~٠.��>���J��Y~�l��%TyȾ�g�!s�!�q#Y`���C�J���,�Qc�E�|߾�b��w�քZ�	T�G�v$���)`v���sM�
�r��^�V�1m��ןw")�0=^|��f�s$E���yc�g�e,&^��#ʚ�K(N����/�~G+;�#bv�T;��J����^@�����QB�ք�q�G����3�Pr�6zr~����TƫH��	��ۼ:�owt�&�!�������IB7?��`WBX�Գ��+���4]�g�����
sRH��l4�{���Gʴ�����]�A�,�Z���Q�т��}�Paб����\�o��K�`1�0�G
ޭO屑�������_�d�-f�c#��8?�aV�5�4!��@w�L��ՠ�ءi�:BID��y����t�+s�9�[r�܈#{-%��Ќa/f`|��'B,!"���f�4��X��$��75q;��ZG���Hӑ�X+-hB�j�=����E�6��z9��jb9p�=o��e�|Rj	��%�"��+�WEB+YR�"iM+*�_��ܖ��v�N֊E�TY�f�}����Ъ[�0f\�w8Ͳ��iȴQ��Z�����UgY84@�F�����*N +��.@g?'8)e��#ˉ샙��Ƨ9�%�=R�kU�W=���{q���7m/1�PD�(��|����������7h�yu�\�Qg��|W`��b�_�O�		�[ɉ|�=iN>�GX���F��PCo�2Ti���Yh�3E�Gi53]BT" s���ɂq|n���<r/���A��;��E+�������*���d�����
Xk]U}%��"�;������u|�p�إ��4�X�5�+�~��o�����L.~y����|��ڜ^�� ��U02�^������&��l������a$�{z�o���|Fm���~�v�`�;�*��Q�5�7�"2D����`ץh�7��z�T3�C�5L���&�����>���;���g�q1�Yg*`�;T�R1���!|��OM ���yz��̄�t��*4����"�a�Ƒ�O��"�\�b�T�~]�	o�5>��̍]�`��i�\�y�c��I%CԔ˅p�m4)�}<V������'�f��L�m]�D�$\�+I���o���H�ĥ���A'uq�Aw<<��?Jι�p ���2N���ݗ�p�K�U#��w��DG��kd{�z�-�*�-�`�c��ሏk��y��ɨ�v[����v�_��\N��>�1�t���ݯ�9��"j�A�x��&��K0G�;��Bz�Azr���HO`�Ĥ�pT���i`p(�ߦTG���9������ �L�|8&xĬ��n�g��Kw���j8��j�(�p���V�N���k�,.�9T��r��*��>�稴�q�m*%�r���)�U��v2�pD�OEp��<z��  l^���:�=T7�F�1��\�.����W�@C8	�O�7�����ݥ[�;��&��J)ǝ�)���/nj#G	��u�E�ȝ�'����A�0$w8#�#�.G����+��q.Q$�^�%`�牭��B�w�Z^����W�c��?㪨���#�l�q��D񎇩nW�w�e�ӆҐ�Q�W����<�/%n$�7P�4�,rLs; �5���i�-bi���i\���@.��~Y�.*���,���U���Ҿu�R�qi��%A�m�c�,���k�X 	I��y*u�;�"�\�m�]����8�r�������n���|�I��<W��ȁ�C0/�?�J��/\�jW2�ڮ��Kp�1e|�̅�o��7
�H�����F��tZ�s��
����q�+��9�h���+(�5��xI��ߙ�uq9ͦAI��O��v�%l�RI|��Ô�OM)�M�%�B6�#U�i�����W��������`�w=ev	��i�a�^x�5�Opv�S>`I6]k�/t���V�CL�M�mG���)���@�bl��5���ySh_j?��Ђ&6u�0rքT4��N���������f�
�>�]���rl��P�#��ff����h���4%��yc� �-q���$�@7L$�>�\���f���:�T�EʢE����g�V�=�L��O��}�B_�Ȑnπ�I*�C�!���JD�OC���E�S�jʒaNɈ-v��ӈpA��?�����C� �1�>r�<4j�3�1�0���kI�Ca���T�#�Yz�"N��e�qD�U`����E�ȿS�������	)W��F�S*?�+���[���b��	(�8�_$�ʹa�f�Ţ�c�=�nץCЍy��>���)�l-
��0Ѻ����o�ޏsF1�[��8�`���.�-�1����ԣ>�y�DY�&�%.8a�P�M:��e���1��f	[?�Ϛ�h�2t���T%01�uo�c��i ��*�+�ܔ8�;�o �Gʺݖ�M���XI���5A�?-��q��b�'Ǎ%���saq؄2���|���	�=��f�������Yh�l��57�s;��Ӷ~A�Tn�kl��ʡ.-n�$ �f.CYpn���E���|�h݃t�7��1������@���*��,��۾۲J����9vy�ADm~�ء� �᱕��^�;GvX������!c�`.�78u�	2��]ѥ*" ��6V��h1T�St�^v�����;1�rF�J���'sb��Y�����"��Hg8W}�~dm��T���Ӭ��2�A���͘^���J�@�bsQxoQ^Ai/���#�F�)���@8��,,)��
��JT"�z���/��Zx�=N�H��x&Ow�p�W��|*�`Ɛ���My����8�e��P;�5e��y
kvF�?�Mi��;���yٕ��*A Y�!�m�@:��P���v9���zT.#;R|ÓИ]��6�|�K+
�Ex@�_�!1n1�?���Z���5�눺 ��1)��F}�����n�)�h|%���8��\�Ň1� 3�`�7 ��QƼb�BX��zۍb�pު%�Kc��`��Q��¿�|��|���BA(34�P$����NT�.�Ky> �y��_rF��x{�ĶP�ª�D�F�W��-�Yvȯ�s!����8�޶��~�[��!�����-�;
�ܕ���̭~P��T��Yf�4t�S��`$�8;���q���$�$�����Bb�l��u��uB��P҈��%�R��~x�x۬�.eГm�s���ī:\�)g:�?)�bAv�{FUw��V��~���d�/��|�M���7�bV���L�Ѐ��p4������)	��2�h�*v�mhE[Q ��IK�8��P��K�G���(�j�sh�T��\2c�ZV>�I�h[�#=R�}:��e˿ong����J�-�_Fw.�lа��w���vg6~IF���[U��}��{��螘��]^�:���4����O�+�R��P�Ӛ��&��-���h�/�e$sT�0/]�3IU�d��]O��*�hBW�?�/`��BYV��1u��&�^�-S���$�r��j'��mQO�
���ĕ��_!�0�hr\/'���%�ٚ���٪��!5"�!۾�@N�N �n?u^bڵ�޷�����P�(�X�㐄��s����ӏ��B���~�c��V���w���g�Hf�X��\��v�gJԦ�Ie>�SW�����y�i��Z'����v��U}`u�uifM�D�/+�J�4U����v]�6u0�,wH��<;�_Kj����Ԍo�,��1�h�V�OhW�:�Y�N������lOAIi�9�NQ^5�k��iN���0,@��.���l�%���{'���SN/h���~b�N4�K�x��"u8;Ư\p�L���鰏��TG�v����ɰ��,��3�i7�/�1�$+��U�.��b��ƞ��g�L����BNҡ�d��英\g��'����/��g�N*_����ۭ
�U���Mpe8S)��O�9�Y&#���g�^�A�I�sh�m��-CT�x�N 
vr��g�`��S��|�G�[
O��*a�8�6� dC�u_�YVO����O�n<<M����ӥ�Zǋ쐰�u���h_�e��Z��Zt���e�R�+m�U1��������6W�=��)��f��S�&�<�f�r0#����"�$��
�N9Ψ/�������%�65��0����y���Bh����,�|�s\��[-�Y�D��F���5��K{��e�R�n�k���˘ɡ�Xy���'����8��d�2(���f���_{䜥�=����H��:�m�����.gc���4!�HK�7W��=Y��AJ�,1����y��&\�_�If&[��M�N���SM.Iz�MW��lA*�վY)(�ٓRb��B�	q��a�&�lp�/��r�bȄ��t4k(i|}�hOdR��{�5ڒ�D�&a�i*�
�݅_�;�ƃ6#n��L�-E�]犳E�.�@�5L�a��*�_�-�9��Ea��.�0c:��t����#KS�*�`1r������5��"$��Czd�{�i�s%|��-����:S��>ѓ��==��5�b;�5��>垑�������sy�{,�\FA��_�ր�"��7z��B����g˜K|��	v:���65/w�e��5l�O��>�dgM\��)[cϦ7�����)�L6��Y֛�ÉU��T�6&e��Om�Ի�Dl��(�?Za��a���#2;���?�HoWK�}p�T����q�x�D<�tڻ��^�!�W8\���D���U�P�����-���'������w�1�yG�,������v����G���0�G;����C Ħ�Y�h���)T���Q��Β��Mɭ�� ��F��Ӑ�/�)��~��'��%��V]y�*��ۄ�ͥ����7�����~	�hU����<��bb;ec��x�) ��9 ��������N�%uE���/�\e]�����<�"Wa^����z�����ry��%���@$���C�6�U�zs���I��.�! ��X{�E���ꐅ��| 9�,�oSX��w�J������aZ	�0l���<�3`���J��)�:x���۰�aT}�ڰ���Ӣ���L�+,�k�_c���S�_E�qF$����V,�?�Kt��s��N��Y��y�fd�@G��j ĳ����Co�-k�6:��WL7�&�a����9�X��e��sFƤ�����h�/J7��E��~�������t��zE�M�ЕrO����Az��g�5g�M�HF���o	�R�HE�ȥ�3T/�~�5;Xg.#lc$y��F]m�`B׷�,���0��acS��)o�iS�s�Iu��s:�a�D��{�R.lI~��
�,b�q��*�����8��ǍmE"�?�p�I��b���TVÞO�^��e58l��5Nʃ�	FK�Ԧ���S�j���g7!x���Ř��S���P����Ds$�u+I\n
��%��Ds��D�;v�PG_�C����v�,���[�� �犥�E�?]�=o�fו�B�0�w�}�'�ut}�dlU֛��^@��bw��yaXJ�c�G�1_�&����A��C6:1��=�����~�eCT�m=��tE�<���3�O#֬�u�D
p<%@p#�kX�(N|k�2l�j�Vxߑ��T�7M�?ֱ7��5�>�YY`r,h�=_���u
���~�C�i�'�:[��������Tp��J��E;�[A� ��
��w-R~��G�IE��'#gk��n�#�):б��9�l��>��)��-���Q,�B*"�3����^<�MZ�JT6����,|P#�XJ ~i�U�a,�(Z&�J���P�t�f^���Q�_x�o�z��j��qvS�c�����(�k5��F���r!]�����*>Z�+N?l� �q�h��?�t���.(m���ܨ��@�,�I��
ӝ>�VG/6�e�,�|�N�`l�_&�m���X2;���
.��:t�#P�M�G�m`�/��ty;e):H��W��(]�!đ|�橺lw�3Y�����ЪVC�c���1h��؂�����V>�y�>�k�����?�aTV���ian��6����$5R�1��]ݹ0�3GV{c}�"�̝w
X�_�U����:K��qVo�,5e����e=\�){7]Ƣ̀�[I�L�3W���e���͟�2���3#'��H�uh�P�(y��*~�r���uZ@�m�ҧ��YA�W��%�E3��}�p�1a�&�7fH�.rXΨR�X����AD]q�x�-t�[�+�5*QA�o�ˍ����&��u���.�T�$iQom�F����Xʮ���uxi�G�]���`��0��<Ik뛙O,�K��Q��2���E�ĕ<�C���\����sǑh�4l����X�?~��k�I���$���o�]d$� � W���.�>��m��m�M-�u{&N����NpD[CW��&C����#!�m2  ����a5�������m�چ'6�Sy��0W�܇b��'CIQ��i>��J��Et�p�C�
����!5Q�Wx&�E��G�JUs���:�1~����I�<�B�DO��i]�.Uޢ��/�f�GI{_���z��b/�hG�x �U��$2�R�Xy�!�?�����6
���n􅗦���f#������v�В�FY��Wz�V��~�G0�SӶL�`;X�x癁K�U��Ƈ�6,�Bp���+	��0����~��B(�0��X3���{��'�r�%�H6F�� ������(=K&��#D B���%�{�h�D�/!�o�@E����>��hP4��w��rgo��g7ra����`��F���
�Tc�� �dh����-��53�? ��[;dX�N3p�Y·N����Ao�N�γ��`B�w{!?�+"���å2{/T�<6�((�ckCu����6tTAd�`c��u���u&�{�ZUY��(� b��i���V�j�e�QE��B��8���jXl�q��D��dl!��E�����|�=�x"�4���
�}�P�!7C���o�HQ�Ljo�
B I��>�p��uA�@s9�^������6���vv
�7q�t�3G#��Ͱ��@}�R���-�1�ҫ[d�}��»�_���?�H�����F����~��^j�lS/V������k_&cF`l�f�Τ��f�m��X�*�sm39����}����ou�1$LR��Q��U�?kC;��8�gQĊs+���"ױ ��v��W�^�~�&�\K�4���>�4h��թR<:�noEJ��F����jg]�ުM(���s�1q��Q5{��q�j`dO���(}%����H��y^N���C
&�����1����R�>��Su=�B$;D�\��f�{=R���	��"�*i��H�)i����$��)XXS	�4-�V�_"mg��Zt�'�3�K38�ޗ@;y���vK�S;`��  
�2�멑��w!P8iE��#�-��t���ݤ3#gv���˼�qV�0�<oj���8���i\аD��+oK׫7"@���Ȧt�`�r�(r'n"�/�ʗ�HA����w����C��̟8��6�]-��	9:����j҈=���g���s2��*\�ڌgs�J�E#�	de��{�,Y7껹yY�>�I����@�P��g�`�I4�~�Qi�.V16���|^�(�{��x�m���`��9N|R2�G��uhS2_v�����Y�J�7f13�
�'u8�������]x(�!�U��E졛��Ҕ��gx���'��kT/$�p}=���]�\(� �5P\�_�J��ǭv&+XG���m��?�M�� ����QeamSN��n����V�g���%�	9�����Zn����R�<���jۢW�-���T>򑢴V���9,�h�5/3�S�;｜	��_����o\ӄ�d�s���R��a�"WF���	�l�󌶌���XT�Լ'��g������¸�eɺ,�Z�Kk��,�7y�������-�Au�n�f)�`i��DV_�5��u/8��Ͼ�����;��`G4-��ٻ8�Y��>�NC�2/{�"s��ު�g��R��T�+��L]��
�Ƀ�5�Z\���'!���	��3��2#�춀����q�2��}4ccj>�� ׈v�<�܄��ȋ�XU^1�aJ�Z>�H$��*����(o���
sq����S��e��z�U���_Cx�Wת�p<��>����ΐ�ע�xp ξ�'(��αW����7��>+�r�3zr�ԩFn� �U�S�A������x\r��7��"9���� G�7�Jj)�$ݺ�8�k�|�CZ9�i���^i$<+����,��x�f�;E[Y��6�J������ӫC��6�Q�MZ*�3��0b�a|(��a/�Qag�yC�0|�K��6�Bu����G,�ȏ��7�+��;ןv%o�ώ�R�|[	/���?��I��u8L.���[ o�C���D�G�����==�YW�TL+�WV�����Ϭ����`��MA{�=y1���K�ּ��'P��PH�*�|/�t�s@$�3.�����+���Q#[�o8X�]5!�U#�^mK�ꮥAipr��
���.ԊQ
��q\�(i��`�B�R����WP�����]Aj��d��ׅ�;qَ���h���w�-z&��`Sq��R�m|Hd��huƲ�?�ƺ_)�ە�:b�NZ���Gm%m�}�8�]��t "�#k��skB1�T ��N<��(���A:K���Cdm�1t�t��τ��fY���V��WAyK15t��rH� ֛����=I����Ұni\i�n�"O��IH�p� &�(:gB^��|)��֪6�k��.���v$���7���8�D��3W��Y!D�i7fT�'�Wz��TD����t�=�'V�=f7�>��ei)2�7���$S�]��33��F�u�cK�v�U ����}���mb�A�4�2�zRb.��s�.<�qj�� �ʈ��/�P�0P�,�̅p�a�X��v䣩�\����`�e��	�ҥ(ޙ'  ���\NP�B�]������:�m�D�A��5������ުݱ�ab����m7ڀ�k"����I�@�
�C��.�"�q�4s�����J�b�t��m�/S�g�m����%����%�)l�=�Jc%ٰ�5&��6~��T��ĈY��9�a�����` r��'�Ã!�*����ν2���3.έ��w]Xَ�����ܙ?�"�C���:#E �st�	.z��ho�)�j5�[znXΰ&�0��	��EJY'�ۭ�\��4�it��y�}�w&��j�@��FL�W����LB��]����R�vx��X����B{Ŏ���V��A0G�ʹ�s��uA����/\���8pe�RB��~�$���W_���������DG�<z�<.��0:��${���?��m�L�pV��em!�b ��,�$H�;��!���Uf�.C�s��h��ƚ�r�F�Q�
�{�fҥh��t>��@�Q�P�{�Ք2���T� ~����Sh���.��R~�����4���6�5%s���#��`J9:���7Oe]�)ʹ�Jv��i��_C~1*��h�1T�&)��15��	�#W3�����&	��v� v��s�H%~�|Q�{T0%�P1.'^��Ӡ8ܲx��A�΅͚	�R� Z�P�x����	���!��]?���,Ƿ5T ΁	Q�('|jf��>qW�;�����`��p���{,'��S|�������ϫ8�Nb�&1�a�i�V����{@'Q!�p�z�*{L#_֬����N �y�T�~�1��0�����J��Y�� ҅�]N/�1��\�7�� ����n�'�A�׫�'wDhA��V���lJ-��*��Z|,�/��fZ.H(X(�a�C����K��GreA��g�he^��9�Ux�'��U��".�z��:m�47ì���g�`)Bh�7���F�k� E�'׈7a��В�X_�7�03j 8��r�L���|�h�s��/�7P���.�Xޡ-�l��F��CT�t�		�wf��e��x��&��$"�_�������qufQ�q��x鿖���ЮL\�?�̟�ېY�K�?��¸�^[E�a5�/�۳.�H/gj�!�S.e`�D��,<ȭ�ݘ��J���d3�W���1؁p�h`��I0�1��W����h��W�c�<����6���4��CccK1,��d�G�mn��e#�QI;hǑ�w�#{��EʱJ������ߧ���w��]~��X�^D��M��4�J��� W���t�K3i�7M�9�b��2�7�ޱ�k�c��jn}m&�*��X:�`����=��*T ꒒c��ɕ
��hS�O��1�6:�y;��V�?N�����k���w<����E$��B����.'d��Yo^KD�)u��=b�<C0�V�/#�L^�`��qB"���O:$J��6��v�3��� <BbAKVU�Y7ky-�7
�X��}�d��,�E�h��� '�FyB���u>` *%V�'325��2*XܹL]��SV+W_��k�^J��ͫO��p�s=o�a��h�É����s�1t���pu� I�ܼ�U�^�P1ٙ�����'�o�E��C͌xň��C�<�DF��]�09��˿� |,���k��g��L��V���B���F&�޼�F�H�Ff/Sb�*;���'c�v��]+�*p#���e(("�KL�ղ֒��ߔ���uG,��G���͑-�����O擜i��g���Qj���Y����jObI^�����7Cn�$ݩ�i V{��6n���"�/|�Ĺ?˰H�- ����t��r=���T�DB��,M3�)i��.ژ>*��v Jl�D�7T��	ӬC� h��b<		�R��O4�i�� ��6��~D�S2�YY�Y6j�s�GI7u�8�̪�J�!֔߼;�Jq:"M��^�~�����Dx���>`Z�dOb�N�}=��
�9�e^�A�e�W���Y�#�Sb�WT8�T��6�M����0���Z���Z��#��g������o
\r�c������Pn�i�Jv�g�����4�z�-���((��n����z�X[�&o�@!��n�z�rbAR �+�M=�~��sT_�����>8-^�7~���-`�	,�տcgS ,ր��_�"RvY�*�r�pq��>; ��}M�?��
N,%FH�Iр�;`yG�ι������a�����8��۲�u����o�������)��%�Zp����������A���`��U5x��tx�O��<�3ߢ|r8�ǌ�+X����3u�R�t�t[k�
p�S6�p��e|����S�qm?���*�2/��3$m�\ē�ײW (��؞Hx����$�#"N�b��!t_�����m�V��e�=3�N9,���W*/cv��y�G�c0�ؚ����JRi,4s�@µ���h��~���]��)�۶)C�WŞ�|�	&Pm�>[�`H1/��]��oƓ�[-C��lX��3�:��S}B �E�P9L�؍�(���P���%���WWV�x�#�MA����S&\W�g��,��܀�n�,�*i!����m���tD:�..�A�
��>R�D�b���n=G��-ra�����#���*�s� VYx��<����A���>�"�u� � ����d����fM��c)RZ��q`k�dX���\]���bF�`�.��;��a�	�vs[Lۈ�&�����(/�1S�� -�Լ ��#'��7�TϜF�9�Xk:�aV:5�Ag�l)���R3�S�g���ZWso%�Z/g`�&� �8���0���Vp
��σ�
MX��p�`���v�v�ݦ��xǙY(`�9g!�<�E�X�L�I���#m���ZJ,����)N�8���>�;k���J��*�93+KEq��
S�d���>b(x�Q�T��WT�.�{0k0�O*փ5.oF�VdɡI���U����b"��NR!5�j�9-��.��JG9C�<30�^W;]��B�RL�P4�1t".XE�ط���Gr�
��e��)���nӜNzS�^`�z5ڦʱ��EJ�~�tb#������~�[K{�09����$���u�sj�������dK%>�;s��A�H-�۵�|�W��Y饽 x��(���w8�[p��MpD�KF_�w
� ��'�UEo�����������)��켅:���4����J���⸕>���(�g����9�O���f`(e����4�1��5���Ԥ�k_���·�ՃA�K@Q9��c��|e-w=��O���8��2�U���[#�ʳ�<S*f)�%�M���v&^�n�l�5���Y̨��,�ay���W�.�Akg�ڌ�6H���^w}�"�^�X�����kF�q+S�h��]�:�1Ո�����Y| ��u���s,�p�B-ok.��\7����[��a����D��N��j1�Z|txL[�9�8�&�}���I�Y�A>4!^�����N�#3D��~m
:bl�[�Z����Ǩ�U��Y3\KJ�0\� g<�� ��_`tUF�g<6�Fz�a������jɼ��o�(:xC�� ^�E�'�hp�\	���~��%!�;wwso¨��%�\�nȾ�ٸZ,��H|{y'icu�<��o�����FCcɁ���V���5��wr�˽f(�'%Za��|������p�%�>I�lI��o(�n�4��Ȫ}�x{��Ы�2��0y�����vp��K�Za;�q1"�.
�<�[jt1)�N�KX)F�Fb�!�o$��������8�^�=s'|�⚴�G�]���Y	�.�M΃o�V��K�$��~ײ5�x9{c��w�p�66'(06�lW��b:�w�+�ܗ�*�1,R֖�[��MT�RK]Re����n�3ܙ਽��I���vb�v��X*[��m5�l�����I�j�Ʉ�?�gͮ�i�g�9�w��Q�����AMa��}�DXvo��� ���GS�B�YHr��h��)����Q}@Ӑ�}�ꓲ���hH���dv�46&�S�9�1�"��EY@+�Ob�D<m}�Tk���-�"�h�&���
�Q�_l8vؓ�&1�J�r	���R�㙡�[���J�_��d'n�`[D$2S���*�{?��В�h�Z����B}�&96N������f�z��Cd��b�k勏�`�
ψ3>gJ�줦����s�>������˒�7q�Y"�)N�CeA9�wr��ig�+cr9�_���l͐�n⥡�G%V�g$�4{��}�L7Z�+� a.� 4���:�1��C6��5���ڹ����~��J�e�u/�,H:U��9�9�������1�eG5�j��i,��9�Ba�Df�Q��I��h��o�$kk{�����!��W���yi�v`A����~���η"M�q&��A3=��]@t�y~Cs�9��. XhgQ؃kZ�y,��'ํڤo�� ò��=�1:��J�=�Üey����7��G�׽��愆�r�-��vi%�2|6�גށ�r�^��+m6)�+�ˡÝ(��z�����������"�ޗİ�	�|	�yډ�ˠ���p�O�S�����R������)��m���]�p��l�����gOJ����k��"�	��6
/�v�lY���/��?��'�ȸ<��Ǯ���<fq�a��C��H��1q��_ʨ96K�7��z�@�۳I�p�,����Ω<��Y�����?8�H�� 6�
�d	��|#�
h�y�
��\iG�4w���ħ�����v���SOFm�FQ����D�媗�EpD�#�x���b�s� 1���>�_�+Y��5�.@����fuӼ��\�o�L�
�R�pV������R�C�.� ��6�8����R/s�o�kd�����cx�sZ����}i�xZ��*��]=Y�ti�[����r/Jk**�uR�q:V��]7�� e�G�Y��B:��_?�z=���r�d��	�1����s���+et+�?�W���������׻ce�7�����R������A}�K�u�/Z�$�^�Q���_Ĉ�hJP7�'�<�4mG�-��П�5����6��!�Eo^j:��wP�t��"wΑɒI"�&V�����YO��?�""R�lnw�dx[����>��Zv�"�s�_��W8	lR�+5<������p�C\3Ə��ߒ��z;lʱu"Rz��u^D`�\�/�)Z<ŀ6�l���:Ghvm�|��tY��x��ңӁN���)vqcfrk�w���}H�z]r��[4*+�y��v�;ؾ�1�^��n&��ޭ���.�p��@SO�0�0P�$��Y}�����48���G$ʹ&:Q�G��-#�� 2�?r^O�-���(���k�&#b�9�˪E�1��2�.p�w����m��D6��mtP�-���R�l s�1_�F�3��+hw��;���t�h����:�r�H1��rvPK�zn���wڭ�[�r�= �ܲ8�>�?cݺ���Q�c\3�da�ӎA_*�@�ʭ)Xf�ǵ���@�o�jm��&���k�&6e,��|^��A��`�V��(:8��sǶ�nKX�[����!���9*������ 9����8��Ğ��f��B�AGŀ�XN?�m������ngA#�l�6��Z����i	�^x�,*�)�)d�^�Fc�[��D�8E"5i6����{@�wg��KqFd�o~��2��Q��2��>adʙ�[!fD�8J����Bs�Jh�4ns�ە�6�S�o�T63�ƫC]�k���4��J-��[�3�KYp�Blj�H%�{f��W�  ;���6���g�����}��K��7���T��J^�DH��F�M�DG��领}�h�^��(\q΂�Rj!'>ۺ�,3��g����n�%�%;�Y@����L�-�d�_�}�7�2�%ך��� �s[w�]�s+�2�!h�}΢�k�B�_�$T�&3��>9�JV���M�^���{iL��vY	<I"� �P�*b�7�& �*qH����s:�~���}E���ı�����EЌA��Q�uڸ�-�\a_]��Rx�]DRY���Rk7@��c��꼍�UZ�72>P,��Kr��KʬcӇ��\ןgi�!�<ǧ�8�DM�f饓��B[j.Z�f"������ܓQt�%K"v���WCa%y[{
�Z�	�B[����V��y���t�����6v@f�?GU�S$��t������woP3ֶ`HC�=�@TMHL�02_�%*bM2Y���GN&����S�dB�_�[`ڬ�L������i�q������Ϩ�:���	S�Ex�ڄT�j�M@JN�4eoNci��F�*c&&��S!�Z׌0f(�"QR��[ ��jfW�"������ICt�f �Ы3�5�/��.(hԍ��K�\�������t9�fLרie��E�Í��U��y@s�E-Ţ��'�No܏@/+gӐϋ��� BE���Oń�Ex^p^U͐�$��E��a���/������,َ%|x�ꃘ*��@Ӟ_���٥�T���՞��/q�/�b�ܻ5t�?����g'g,e"�&�g��%1��_�O�@]!��M�k�.�#���-���J^�/{����	�i>�b��b����wǅ�����R�r��lp�{$/v)h�7� 	0w���bR�A�����$���()y���Iʤ����@-T:$����r�/�0�����7Jc�U�P�ޓ�!ϔ�h�����B�̬H<�r�����9a��B%!�65�	-l� �3%���b����Hx" 9Զ��@Ov&��~�"����8�9���1�:Z�lU5��QWj�^�	�$c������3��NǢ͐U��F��l�����������bGd�G����Ԛ��V��J	��:�� �#���������0��U�*��y�}I��,z����������֒�ފ�{Ԑ��n=-����<��{�"���D��N��_T
����i�������#�Z �v�'@n�\|���A=v`p^��
���*a��H��x�i���w�SE!��E�������O٧3��a�^N���޻�����>��p��"�������"��^�q��y�@-�ݝ�&��A�Br]��0�u�#�P�7����f��g(�L�������ib��y�vd�wj�w�l���i��z�=�[�{��k=8�9bPۂ����'��P�� ^	M��e�i�e�����g��&�3��Ʃ�E��$�`����7F뼾|X�R��XL\�����>���^��b#L'�2H�����XB90:�LQ�@��7P�C�l�.*�nA��TI�4��h̛;������҆����12����y��4�7�Va�f�Tr�8;�� ���.'��Y�u�2"åc
L��z{b�M���qy!ktj��G� ��߄�m���8'��%�)��_,]㽐Y2B^��q�	�
�+jN�}К��O� &���ޏ�crM���7C����[5W�3��oܨԥ���ࡓk  ���,@!܎�T��b�{M>A%1<k�ph�9�����LXN4�JX�X'������v��^�@$x�!�-Uge0��a�$V=yM˸q���=]P�!)C�n�Z��̋$V��!2U������%#i~\��O���`�R$[2 غPe�8�@�E}@qm�w�PB"6P�6�/�����!�u����2�8��]��G�˕���/�x�`�ԇ�;#��]�u����6(��/$�3�Na��«<,vu䁠zvUE^��ӁG�y�~=x(�����05pH�6�t@e0Y���c�	���9�6���gsTCᆗt��^��?e�C8�v��V  �lO;6�'�M������C3AϽ�X�P�e��_F�8:c�������G~���,U�)��0����*	 �Ҁ��r,g�1)��d��Q5?������]����V#��%o�wB5LqZ��[Iq�w�x�ņ^���*��.����K�bm�Ƈ���Z�G��U�F��O/g4O�X���5��Yevp�;����o�� >�+	��gް�˟�6��T�fXg��ݞ��?��u���׳.��w�M��ҁO:ld)�k�zC�S��9�/g$©x@���2�YLE���v^��U�F�5��"Pe7�p�T�;��G��2�^��>s*;������<���U�,�|����c��[Mf�� }��y�w��%q�<���^٩�vD�^�J����n �΁{4���\x��aϼB*ꗈ��]���n5G h N��2�����n�m�:p4�0�"
mX�V��	��e�q� ��w?���9m�xH���?�����O���'w��}v8�nY�ѧ�@bq���ax�"+`�*9�c@oLNr3��J�S?1R�Y-���RL�����3�R���Abaј|S�W�5dS��/� �����^���� �fX��b3iZ"<�آ&��ٌ֣*ԝ\��|�/f,�|p6�� H_����Qthl��0p��v�#��鍀�d_��W���4.�� �|ٰ���s��l|�
��=9���n�`�3�I�qv��k9�d��A�����ᐘj�����^���M�U�F�So�j�\@\��A�!>�Ț����L&���ޮ5����#������f[��P^�k V]e��ӵmhK��E�M��G�>������\;wɘ-��^9(����F��^/'|kII��RfP��E �)��n�4�b�y��Rf*�V��2�6�7���0j�E2�v��lL; Zw�噴�k�G�Y��D�����%y���J�Pn2�^���8a�$�7��\�u�p���~��8|��v�������ݿ��`���x#J����k`�1c[Fe�w�+]OX�r�L*aLzď;�vA�J+w�J=E�y��LP�B7�ݶ����&S*I-����?0�B/�����Ы��p�q���&�N�����n���L�5��HF=Ѕ���W�^�Č��1L���H���G��A9���-�-9�2�	�t�?6x�5�'��}zduM��h��J���r@�I��^�I�0�r�w�d��c��q��*?嘂h�X)C��?�!r+��)�O�5n ~��[$� D?����{=5��qͲJ�i����=&��?���\>ˋ�CLtY�IL��0��l�ܽ�Q�Ȅ����C��v�����鏈d�9�	�i*�)tH�'�\w�J��Qq���3#�e�g�\|� �i:	>\��i4�׫Yy*v��%���RE�#]��ˮ��	��5u3�BT�n�i$(K����sv+�qcac���S�n�4���6tE5�#x�$9g`<=f���tT�6���M������)�'�������5��\R�vG,f�<e�!˓I��)8����7���$��	�8V꺀�>�k\�}�e�$����XS8�`@�Tqc�����3���i����x���E��U�m�'>��[��qO�ƮF���Bf�M�
�T#Ȟ�TǛz�]�1�W=���ض ��&��N�Wy�&H���(�>�ݩ:RY�ҵ���QPqK�գ���v~2�����#he�� >�M��Z0�$��.�n)͊g��d�eB6��� �Ĭ.��pF͒l)��N���tsi�� K�*�zk���Q��W�`Q�לq^��7;��3Ǟ:U��ry���u��nk=��F�{Ӏq�E'j!��f�߲��g�Ga`�5�m|�ǰD|�*�dx�`�Ԥ9��f�u=�� �teeX<�V��}V�e�%W���q���=�H��^wLJ�,�A�g�8�=ڃ�Ax�Q�x�J5;�<R�?xMO��H�Ө<��_�i�`�h����ϐ��4�6�d���x��?H�����zl�R�s�g�<�Ѭ��%I��>�#2�zBt �;�/Nh���$v�����|��|��8|�x�Z�S���w���.
�od��E�ؖR]�T�u���3��q%ˆ�=l+�±P������?\��v`�z022�oЉ���DI$c��U����	��A/���,!ࠓ^�4�F�>�7�b�3{��w�����N��TNR���y��r�)��#T����jЄȈRE�IzeN�E���0����Ѽ��E�r�_����ڂ �i�I�*P{���R�X�{�:�1&4b"a���5bN1��B#JuC�Д�fe��|&?P7�^�.w��
��b��u��q����n�tR������/U�<hB�3���GޫG��؝Y��C�����4�jLD�YFD(�T(Mħ��c)W�wDɦ��"�(�A�38l��Vgf�m��:u&sl8j�j�ǥ%e$D��M1��,���L�	c��^I�����rD���ޟj �֥;��&�����2FpǬG��i��8�r����ym�?��͙&��M6�J�AkQ����iȠ�_Qk~SF��N����EE���w1�I�J5<F*����G�o�Bf���#4%	G=��(P7��HM��ކG�Pa��W����%|`��M)Y��zt�b�'�m�eUh躏-���l{e��z�yp��[MD��r4V c���uE'P���;�����Ma�{��+%7�a# �wɗ�KD� ;QeOb�γ�z?��|P���B���(���#��O-���V���(�M�h��@e��DU�hv��K���O�Y������R�7V1|���F�닝s/$YvTi%�,p4K|3�R�i��<�=Px}�f*��5�Obh�}N�+̥��.�� �;�j�8{���Ub0��i66X
]ɆoS�&���M>g_�H��g���ʗ��K,tQ����;/)�����C�'U�d��c�(Ţ��n��x�N�i�M/��$��
G4�'�E�u��cXJY\�@r��B :��pq���^{���]ce���5c�����D��%H�C�,��xD6�[-�
����ƥ2���Ko��	+��ބ�vO�Ih�nG�������6�BJ�Pu9��U�Dӽ'h��U
n�:�?�z�d�C$�G	��tx��:3sJ���3��NHf+�֦�,�����]����Z5q?e�xˀ��C���#�WVp���3�L�d���A����)a�U�;G�2U���9P�=>BbC,wXD1��
�x�"��p�i

�ڕ�T��xV�����=�M��𐰙�}J�h����z'�w5�v��T�~w�z�8p���awQ�8���̐�Jk������_63{�9޷7(S�A:S�/���.��%�n( �����( l'�uw�!&}n��T��
c�Z5�b�t�+/`�% C�%�vCȄ�cKZ����ӓ-�2��;r�sg#פ��-�m���i�*^$y���_*�6�mC�g��Ӑ��P�������Z�=%5�T�\��1�ѭ(�ƺe5(��uH|O<���u�W�gVd�ď�w�z&,0RKِ�U�M>/��� �žJ�)�����[�}�!7=�:	��1g�F(Sb��(�,�E7ͺ �w�����g�!��2X;�5�����؇p�e�
��ՓD�F�p�i3�v������o�������#-�_^_��b׮e���gI�I�šž>0�����$5���|�%�v�hfIYC��	���.��J�h�;�r���M��)�nwdz0�2�Jb?1<��'�3ۖ�nX�P#�_�o��wnC�ks����\v��H�,�\�<�����m?�&�ƕ�g,�ܿ�AD����?f��X�/uև��B�V�!-٘�T����	s��Њ]����^��Q����
k�+�\��t���3��)��K2�a�dQ�������Ό}ۊ��e,DET��u�+�k(|�kFA����\��`���;<�]��e�����,�C�[k�m��9��&��o��\��>��A�zug4�����b�agmH�oN_�Q"�'i�M���#�k��-E�b�&0�����������,��-%��+~J�uM4�|]-I�պ���Zh���2j�`��<9��M )FJ`�9��;�-Z|��f�I��JaiK!�Zrԟ�8q� [qbw�WY+i�]�6�%��~ƴ5A-!ϛI�� �j?Ói���|Q���,���OO�1$+�@�� ��r�m,�!��]��"O!Ds��6��'���9��h"�N;���8�K;|�|l1_@�	D��ڍ�h��&�aC!�O��0�B)�j,F6�VOO�P���G%{��9���S�!4�����~�?>줧~�k�^���H��e�x���)��n�fK?9
CP?�Tq}gQT��V�*BÃ�p0��A��>�_�ҹQ���B�"�CX�)�Tgs�|�����ʞ��z�����v��-E���}�vu���«���$]`��7��R:ʷ3_B�4	����&���~n�6�D�}mcT#�k�
d�+> D�%�n��EL���PT�z��_��?%r�=�U�7*M��T �'q�s���Ma��N�6.�'�kР϶c�;3���<<E	.v��ONP�Lߑ�"tR{�YS�K��t�`V�R����1m	�M"oFV&�n��� \^�}~�U�up�ț��E#Nͱs���XO��{O7�����ju���b��@��|� �~4s#�5l%�}W�`���~���0��O2��=�L�,w���D�Zm�dB��]�2���������'P>��v�h��j�d����F��3%���ZDEUۃ{~ ��vp`����fu���
^�Y�k�ތ[?�5 �٨@��d�3�{
����$?�U��n��6z���THڂr	����	����
;E	Џ�k�_�f��W��fPH�����jf�����<��c%j��^�5j��X?��qL�΂1^2�{={�#���gl}��
ę�RīB���9�E��v{U	��
����b:�	L�����+����pc#��80�m�Y��z���G=E�C��;8o�τ�k*X~C�д}�\v[]x@�I��~��C����6�=��[ �d����C�Mf�r�<�����.,��j�=:V��o�u��AY�ؖ����$��	��1H5(rf�%s���X������6���}<%3�X$c��$�<[�?$>���R���
S���*&����d5�M�t��.op �z	W�b�Qh�Z����Pq�8�1T�PͿ�I�c��\ �W%��L[, �L�^��^�(t���iz回{@���FZ;4^_���ҭ�iA�!���E[|���9Cd�YG/f��h[�5
�~� 6��[��dw�>D��#�Ҷ���'L���.�����Y��J����G�%�*Bm[o�j����tg���P��0t�f�Ƞ���c��Eɚ2*�͖���R�3��s�\l�Y����`j�!��{w��v�cآp�ν�2/D��������W��#㇥�D�^1�y�퐚�~ w��K��N�!�²,gE��*})H�$���v��l�l��20O4�	䏓�,�u�bkB@���{����������"�Zԟ;Q߭�i�X�����)�@  N�ݔ�_Vs���%�m��2�4��V(�`XmkY��nzͪ`�����PPDF㣌B�ӢD��<����?�qԸ��\яu�{V��i����.�6�p������P��V�Gu�JI	��[�V��/AS7�N=�/±-�� I�a4��	9|�=���e���������g�A�r4�@K5�X R�ܶ�]sP��id��;�W���e�p�VQF�D6��(��̌��Ǟ!]��0J23���S�	����_���h$܏��ӆ�-�2�f����lQf��X��T���:r��S	��LD�H3��O�Kړu����I��cn�$^A��/�=�7{Y��:f;����fv���
?k�j-��qB���">\�h�v<�<Ik����9�T��
��s6i��e�Dt�tt/��T;�=Wx7x�9hb$c��1���}��j6MP��)#���MJ4\���A��0��S�<�f��̳iR�Ń��Zh��5 M���!�������(��gV�j����] ��/*�U����������n�����17d�a<ʩr�8��E9}��C��������CHCA��|��52�Cx �I�[�8q}�X����
P*W�\��
}�8{��k��{*��:]bn��D��#	������|O�8�I)�pvC-����JM$��ٵ$�RZB�^��5�����m��ߡ���E�~�$�%���j/k�5������E��g�`���4\��5����@��yu�߉h>]���\�����䬰J��󽔤K��~�$�)+ BWC*�\ �IXm���CHxG_zp� �od��5sD� (S� X��Hc�BX[3WV2;7�!�d�&]����X3��
�|�`��m� �"&���!NQ/k�bE���cz� �xoG�G�p���V~���:3��k��{�o	��/� ��@��E��A�&�|���s�T�.5aDʌ�@K19�K�ҴX �A���Z
��1�uF4kmx8�B{��%5�2"C*�V���\�u�h���Rg*-%ԙ|@��/�)s�����cxl�&X�rq�料֩�lU��Q��P=���>m���t6�`@�JM���ku���u�[Z	eV�vE�2�.�FK)�NK�
�=/����},x���k��,�| 0.qW��L��]�D�-�1N�$  �<�/�Ar��h�+�?9a���P48�~�'�?ť�ѝ��'m[�9�.���!H��������1�����!�Ǒ��H�m�t���b�d9�rA�%0��e�Ғ��U�l��޳ʹT��]����8/D���͘;�j��L
O�3U�*m����o�t�ͫ��"V�yx�,��1���� �Va��ջ���|s�F�jL")zA�7e�x��͋ỊB�a��G�2����dS��N��Ds)'��/�S�!�q
�b��8�w���dp��S�"��+.�ݔ��e@�/��G��+hD_+Ɵ�پ����U��;�����s��}�D1�]xT>մ������k)cܷ�_
��������*���/٢¹�h����t+�|OU����\G���1��P����2�X��ȿ:�J��^��9v
���}Xl��}��l� �8�OJ�q�����Dm�+?��I��g�Z�3ÿ��R��
�Q��ܯsϸ�+.��蛍���1�@�>�ñq~|sx�]Z:�"���wU#�����*��d�2|��V�P�c6��s����nۤI�a�:���;�����ֱ�O	�Zs�UJ\�;X_=G]���!\7�)@X�p�ut)�1�X7X��C�נ�[�P�и�H�S��mC��C�͐�Ʒ;�Nʈ>��x%��)���5���1PN")p���P7s�!�	D�����$�1 ��v���S,�ރrY�>��$�J�g4�g3߇���u_}|�K2�k����rAgv9%��Д�`�-��B@��oy gݮe�mAl�ŀ4�$��9L�6a��{� &����,TL.t-�F���}�@G/����g�lR�\�:�N0�o6��_o��-I����y��lR�.�Ǎ���M��;D EOB+�I0o]�.�/�S��<@@���m`O�\&�Mv����M�g�A�qJϵ��d��БmU��b4g5�`���n\�"��d%{�5�CZ�\��J�ݨ��r�1<Ϫ罨9AU��.ɂ�l�O-ǄM�{��^��k>�>�L��UR<��P��9YNH^ z8Ήgt���A��>*S�$VF���a����0S�4{3�9f�,ժ�[И�X9�պ�,�.]:�DOQ؟�:��
�|��,���L��7��>���%;t�ħ�˘
�<����\t%^�8]XQ�H� _�@i�q!�trΤT���X�j���DW_��;L�
�	��!s��?^�S̮�����Ϳ�+��n�4-���#dm��F$��鸉8�99:fW�c�s���v��J�R�f��l��h~�P[�JV�FiM��،���+�4�؞�����]� t��t������7�DK�`�ܧt�����UJ��d/��T%����Z�� nre\®����W����lip ɚtDOHc���e+��<z�6�(:������/����'D�4�/r���"+����p\���D�t�X�c���>pW�[��"ӿ���C�؆�Pu	vD#�OCo�I5�umFμsH#bAAQ\�!�u�VX�Jf��O��
T��~y�	b��?�W!��˂v��j*!vk�������T x���Um����S�����ť�덒�y�����6�|AD�9�{����9o|�Y�:�cv�k��VtY����[��և#
�u�֢!Ҵ�(-�ShAT֌��_�E�t� �����"�wd��0�X�A7�"���Vf7 �s�h:)��knd�rB_խ=V���W�Ѯ�����JH�fO/�)��au��������a3|ރb�Gk��tb�.⪫4�g��ˌd+������N�]?�!�kš�*(�(�ʘ#�^�[�
'4��%��w���C=��jk��0ǵ2�5�����~Mu\0�V�Sg���]w�%UyZ�u{=X@1s��f�j̏^(���8�-��+�R����s�6�hn�y[����S���p�'̯�]p�>#�C}W��#U�F:�C�@���f�������Ãj���yix��c�F�(6�{��HB"tR��
�v=}t��Gw�� Qaa�|I��w�XW,.f�D<q¡1�9MA�v*�ZqP��+"F��j�����"l���+G�� �P 4(^qแ���0��b�=h�P��h�)��öƿ@Km	�p��=q�0�֤s����J�������2��SY�<���ES�M�v>�K�5ë�ԋd�wiV�9QuR�\�П#�uee��w�@m�k��-QL�z���D@�مJU"1���u����ß�E��ˠ���\N����w��:L���~,3m&��y�� 򦸈^�[��D�P��;�O�� �d=ܴ]f���I��*�֧(����k�a,��p�Tm��UOfw@,n�lw��*�L���F6/ɰ���Qc�Y�d�6s_�6��v��۱�O2���0�e����E�6+%K5�K���g�{��?�gH��j�`x�~0�q��$Љ;��+�|)&h	��4����o�?T�=�����D�N:\"��o��[|��֘*��0�Q��؀Ȩ�'\}�rԤ�+���J��D�.̓��Wm�H�S����ɜ���
��B��q�$"P�l�e�oq7��Y�h��1`��|���fû�[h��7m�~!g>I��RNmj�us��R?@fF�'�S���)���~�!����JF�\Uh��_aCC@�Z%�5{��k��_��"����,��5�I�w�U\��[v�����dO΋��z3x�n3n��0�8^3vS���=�-�j�Z�HN�z��c���x$s�������=	 agq����m@)����{[VKk6\��bwmמ��h
���Yϓ#�FI�챦�x��o}����	��UZ"Pj\\-U�3DW&�������S=c�k~dK߱���T� ���/�<n暄�d`OPƟ�)�lPF���\2h�t�^^m���m��mU	w�ܹ�e����vP��ڨ�������e1n��@,p��H8�4k�[V�.vW`�
��G�v̢e���es��O��-5�
����!m�GhS�_�J���;w��Ť�Aa�e♸��T�DJC�ì�i!,���c�T�٥U�Mx)IM�ձ)�Hy�ԅ���(v�?�c	*_mw0?�#�{��E�ȳ��a	nU��WH�_�_����S�ȢFV��K�%��FJn��}\��N��u�ܓ�Ϫ�;�g<D�[�O�=�*\'�&���k������{�gt8$��$8����EФy`i!Fw�]���1��8[��ϸ�V`a�B�\�#���K��p�8r<��/�k��$�H'
Q3l�씺B���3w'u,`��+���v�:(�8������./�x�<�?� DTu�$�rI����S����x��<O�<T�^�x�K�$�������9�R!�K#�o�Z�݃cf�K����H������"6>#�h���GESRa����g��X$�	��SU42��������1H]HŪy�}��=��}�(k�P2n�ZR���Hz�8x���3�R�<��͜�~Ȅ���S#��+��¼ۆ����t=b�IQ�Ԣ^+��$[�&�/����K�p��8���"�'�_1��y&�{��Q��� �ϣ!��^U�*[|Oz�|�v���m��䁗5A�}V�J� G��D�x2�L�zy����L�@�S��O"�Ƨ�'zO��,�߄g6�=W�сrX8h���|��T+���풩	�K�P�<���)��?��?�3e_8�����x�bPg��ޞ���]<�4��j��� �+3�ǔ`������o�	��,����Qa�Z�%��Y�'���K��?�gq�����_����.�;������t�λ6_K[:{��17�ѐ^-M�"My̫R#��2`'��h�#��-��A���h���X�AU���-ӰY��K@n#�{�ޏh� `y(�g<�'��4%�����s#b�ǵt�mN)O�B�n�vn��&�����T���� WJ�r=v��Q_�C�׳�C��l�	O�J��JA����4����_Һ�/��U�p2m�v���r���Y�[��I�1BYdJ�1�.h�O#È��wh��>�I뽚}Т"n��@���w�ĄˠBB�׋[�v��j ଀�|��J�-�`#��'��0a7#���I�n�x��av@�1���)^1�Z;"ȸ֓^s�\F
�61;�&.qt���x�ru�wBH�O)B��(~o�-]@��](p�&)��.�5.�y��
��
A�����\��n��}�Gm�C��Xs?�,�l����p�c�3�x�h7O縬8�{��3����ǈ�)zX)u�%P�D,ǚ��T�n8ҼO��ۖUe�X�c5����7���_��7�:��C��<��d`�s�+V���A�u7����V?DY� �Fۻrs�t���^��C�c��p	"���dg8qa��Pxߋ4I1?$Ҙ��D3�1�':!s7�e��z��q����A����$�6�:�����57D��V��x+�~+<o���kڔyG�B�Ac�5����ه0�S_"�G��G��5!����d�R�z��V��t�H��D"gþ��Z�bF�nͷn�OP������ٓw�;)��~��.���$M�Z~�$WZ�:dU����he�s�Ր�%��7c_	�%W{� ͫ��= ��q���D���L""YP�
D�W0�E��oR/~P�|2I�)�e�!Q!���r��1`�B"���^�S�̩������V�^[���V�|%��t�/����fT3/��`d��xnuW�_yMK�Un̅�>Dw���J
��^���ah����H�k�#e�Q�D0~��N�.Rr��+I��Rs�Qg2�s1�� �_�F��|�=����EG���@ɺ�f��=���n�C�A"DYǂ����P�2��f�~�V�-Yk	O,պ�z�C�����^��n-��1}�Ȳ^=��=�x�{��
n퟽��<�_C���w�1]���y�I��G��鉖Jݸ,����9��\���/^��"�eK���t��򒨆(���y�j�ٚ�?����p�(�d��x]�>o����I.���vܗ��;�P�����v���s���Bc��Br���;	��I�T1�4
�Вش�ş��ч$$È��AP�з�i7v���B2r�3}���Ⱦ���|�|�4=�xd�{MnEU�OF�*�~��M-�8���Y��Ǿ�^���P���R(>	��IE�QZ��i��.A�Q�(,牜� ��?�뭜�0B�Q��5�f��R���� �ֵ`|ݕq`��O�w��=^�͸�-b<�Ս�Sj�I�Y��ދ�zn�;��s��1�z��8�*ŁL��,�=�Fի�t]�u5zu��*(A̰�+$$����WSW@�>嫣%�\������L���N.o�:�&7�AQ�o���W�3��O�^���s
��xrQ����p��+�>�C�d�1�~W�5��gdc,Nۃ���p��q9@�i�j���;�=ܖ�[�AQ��'>���p;H�R��5u��|]��q0�s�t�qC%�O��X�k'�fg�����Hةp���a���&lԴ���G�N�ƼjP�O��^ۀ�+��X����%��A��6�ĥ�t������ID8T&���λJ��%hc/�����ge��b����'���*�$%)ʨ����x�x����DP^���W�3��gr�`�r���O��*�j�}�����)�{�����i�\&-��[/9<µ��0�����ISɣ8 �P�j�����!KF�ĩt{~���2�Aj�Hs�X��v2�IYf��'Fg���_S.pG�b"������bH�z��x�H�dO�Hh)�e0���u�-���^��r�3�������$�%��!V�5����\f/p���o׭<tt��E?��pYr��+���M�s�`np�_У~�W#�a�%{NM��� Gv�]�9��u�޽���]��^�z���j-~�wP)n���%U�a��8��v��>4�-¾�M�:�TV~X�;1�H�f��H�4����0~X��/��}��%�T\Idʠ���� >�,��gis����էD�!CC�}�Ɇ� 	I�_y,���M'"K����[�ږ�p=S�V����v��ѿ$z�d��vc���G`=�0�i�<:�oϚ3V�_�O����@vx��$�l~fW�2�%�,r��f륶G�Nt�	S��w�l���$y8�����5BU��Rr�`_^�)����+����_�����Z��&��Mr���a%���FQݿ���� |��DI�U��!��c�6&�����W�S��p>��͂��N*���n�Jm�CFs1�m�'��O�].���g�p�v_���b��Z�&�"��bmM��5��m~��H�x5.����׺��[�^(\t}%��=�;F;��C���Ua��o_]���(���C���i�Z�QwXC�@$�� q�L��0j\cC�ǿΰB���y�UenGI��Џ���Se[,��p"�R�Ul��s��Nr���Uf���@���+.�wE��d���Z��L�'����G��&3Xf���%���δ��)����ρ|�|a�ݧ��7I2 4ɛI�	Z�n���L)�P��gۑ.�~~��S�ݛ�f)źr~�UU��
br9��"�t�`ǧ�����|e�Օ��Q��}m$��@9px��E-�y�V�i�3A�=ۈ]2ɧ����p��9�zk�ck=�a� t4���f�2��@P�L<��7�3����U�S�zBvu@!e�G�X�np쮭ư���_����X�7]µ\���� 傅[��vr���A�<����3F�	V��q��$с��w;ipq������`]{�O��j���ЍS-��T�1�8nҡ���i�£V,[}�ogK�}���\���`e��Ej9��7���D��3l���oG�-!<j�l���C��
����j:8Ԍ���,s�+rE��*�x �s����k!v���;��4����]�ݧ�
�
���0iH�q�:�!�n�@�T�xG�FX�zH	�8�۶�&B�����/f��=k,���I9�Њ�|gY@� o9�(�ً;=��݇4��mHtȈ_��
����n!=�H��r/�<b�P ��"EE"�'��r��HB���|.խ����.� ���w.M�Tk�U�>P����
� �F}H:N@�/|a���`��1�Rj^�P��	�\[��L��[�#�<�R�`ٜ���J0��L��_/�"G<>�z!Lo���n�[���e��HL�iB�y�Z���r�O�M���Z�/��W|�D�P~Jj楶:�.�� �:_�5�a��VQ�v�t�g\���W%�˦�c�����> �~� ��S,0������
8�A���ϱ�����J�{�#4^|\�^��<��N:���tz�.�r4rK^>V��
��0I��gHuP�紐�r���4���*+�Wx�(ޚ�ҝԶ�+�\E�����:��{BQ[H�',�&�U4�\�ϥ�aC^8ɻS�����T8�r�����	�T�'Y���C�{���䐽ӿJ����3����'~]amF@���ƭp��+�����H�^"QXPC>�3���֗A��}cƸg^���;oG�J�t��W4��y
���\�`���8���)����|����X������ǌ�B��yGe�t �0=�"73���U�+�%�U�Z������rl��������O

��=T$6��̊�Nz�k��򥯏�3��qM��B��+��k�G���tLmeS63LЮ��Y�or�F p�H
�����.R����%RwM;E�_>�:�N��>a��N�|��أ��x5�m�"�&��w�zT�*>��i?N<՜	���ĿW��{�s�])�	å\�s*���[y��|�ݖ9"ךZ�����5�)"hq_h���1ڟ��q�nP���LV��Tb|��9[��7}��&�y�J$��J�tTp: ���09w��¤��:��b�P���?7�"��d	�P��E�Y��:�g-�Xv�f��͞��
*�#��� 07��"���s�|/�J�9A��tJ�xr E�@�-ͦ���� $ݮ����ꤣ�t=F ����y�1�+��[�s����%��K����y���=�C ���z�X�j]�zɯ�t�C�u��{��醩�>Vv��f���AbQ�S�D���c�|O�/�#!u�:���ň�����y+��^����5�T)(�S3鞎n���
�����{���=i�GGv������ ��ٛ���]@ݼ�RA�i��S<��AZO�L��{H�ڣ5�2��#�P'�:,�ȹ�lƎo��C1�JU+9Ѳ��Ľ^��a�ܴ#�U[�3�p+$�ū����Y�QAF9LK�ڧ�����4 6<���z:y;ⶱ�G�3&�?w�������
�0��$��q�l��9��ԣA�)�]���P d��������>"[�6�R
�â�OC��[gU\{�)q��S����׍|�	���������g� 0w��� ��v��~`'[�,XX;��S��h�\�o��N��ɓ(���7�۰�x}y5�?E��lE�����IOT|Oi�N�9�t:��tu�H�/�-H���b�H�H����~�C����W�"�'F�S恷�G��q����->����+��2� �k�Fcnx^P�-"4Rb�c��w1`W���wF�t�K�eC�Y@���)`4�`i�]��KZIj�@�I��{�ZL+n
�L6{.T�=E��2��`�3�p��E2g��[�f�U-ڝ����k��*�7�...��ړ�ƣ=d���t&��+�����L�q\e֛LHzv���4��dK�)�� �E�}i������ S�F'\��f���6A�2茥ky!�$�n�;���;��V�c������
4�m��4��-�)�ԕ1k���QY�K�����y&���jV
�k�M����X�gy���2������0�Vp�J�����f�10~BڗT68J�.�b �����m{����hI�*��vn}����t�s$���g�L�	0���[v�[�3K�ː	A��ܖ�����d�k�1������`Ug�-��4G�/U~@�뇀�*����WĬ�U����F�Pl����vo�T̠j`�� 	-dĎ1�C���_uM�����O����w�P�VEb&F!���� w߄���&��j8�T��sr7�5�B.Ӽ����жL�wlJ]�"WG$�F�U2/
i���e]�����F��nޒ����
~��..�P�������>Źd�ޤЯ��]���.���7�o�0/��<g䪨G6���4�3��DN���R^{~ޡ��3����z�.�R�GlRq�L�n�cm�CP�U[$�E�<i��e,�B�����d,y|:��̧V-��Ϭ ��~xƷ���q\��8?�� �ࣞ�z�ƴ� ��D�v��c�e��p^�PUKI�`�3Gw�P�H�(���m�P/u	�Tg�6	ӎr��P     d�F�<((DY���E�g�d <��:5[AՑ����Z���u+�@�S0c2/�V׊�)��TyD��܃�mS!$�P��Ov-��C]J�,lF��ބ��L�Rx�g��V)oiK_��hM��F-R�05�x#�1�Ys�ڛ�ˡ�ih�Eũ�'XW}�yF��@�K 5��B�:���/��Iu7M���?a0���d����CȦ���c�1f�!/ :����^�a}}��]�P�=sI�
B��N��d!xB�*䔩�|p�0S�+3 +-�5�%�.��$R�8�	�*u"��q֘�Ѡ��t~��ZX+P�a-��&+L�]�Rv�+q�����z3��4D��
�U��e�r���D`�Ǔ�/@Su����܀1D��D�:#�q[p�ғ���5_�3�B�����Ҧ�X�}�,]I��x��z��6:�q�'���C��c��%�P��<��G.�s�0�S���� ;^k0�P��h�@�~߲;e����P�\x��{�O қP�V!��R�^^Y�88f�ɿ��Pj:3>WV�sw�n��`�xv�D�{
T(lv�[�g�x.��FY8�-���x����O\a��EUy?	8.zF�=\/�r����n�-�9nB"L/�M�lUx���r=�Y~�/�yIΦ��+� {6Vkp����g��^�'!Ǎ წ[��|,�lfɅ�ح�%y��Պ�Z���T�������k���}o�l��}��f:R���7	�R����5m��>zLx�J�Ez��]�YR�t����n��YAkz�T�܅�4�%)ޫBz�٨{���7�)�A��~E�������}�.gpz"�Ddt%*Z�
)��t�M�1fQ��ێ�o������b��^4>����&��D�B0Tᕩ����)l�jvI�SQ��8\l��>@�ֳҡ3ECS���R5=H�:"�vcX��%|9����p^#�[�ԥ�y��Κ(f�
����?���lʐ>�C2Ew>���7�Z�Uù94���UB�_��.�q����Y���#Hi�MK�s�/C�ҡ�ǃ�)��LW�Bvڂ��B<��jd]<���H�;��P{�������tI˱��6���4���j�`�|�rm�d��&�w;��r��^�l˰|#�I��?X���veWZ�Bau7��
��i�b~*�A��O�B�m��S�6�L.��)'֮��,�O5f�~�I�.͵�v�s%`�����C���҅\{wqUZM^)��gh�/Zcz��o=���P>�#�8���0�.TX@�I���U��0���mܤ�ޢo��^�m�Z��ӻ�'������L�ܮH�ސ���1��I�A7Ľ��m^�@�jQ�wh$w"���a��:��n}v�R=�o'Xڙo���8`/���W^�y�o7D����2�ԕ� �����H}5$O����vF�.9�[.9F��]�9�l�����w��֥�0��9�0�i4vj�0��k�1��1�8��!F�G���S(!ԭ8G縷����#Ѻ���$"	F1��7xD��e����KA����
uC�m6���$�%�u����m�-S�>�O46O�{9F���!a�q˴:��~39��3+���������Ч���D�E����x0 ��p��~
_�m�"!P(�>@�s�-S�l�Y��՚p��k��Ӝa���q�]��B�V� ��I����||���aE��%J�B�2�h~�g��J����V~t��Hm�$:�qO^�cu�:�oƋ���VOe����;�/�<) 	�i�?� ����)��wMI���4�0k���.>j�Y�Hj�[�u�OR&�����!�DThDG�C`�#oWC`�mߟ�/�<��*!K�1DC�z��j@�X�ZZX�]�9]o7P�&���U�L�K<Η_E�QF�R0�'� �"P'󷠥=lĀ."eHFg�e=wF������Ĥ����v�����|�k���;^;2 �х��#��/���m0��F����TP�Y��K%ل�:h�ص]��svOa�X��L���	����=�|;�Q�4��g��L�ڳӻߐdV�$qJd��J�̦��e�C9�-��w4|M�
1o�jt�=P*�K�${�p���)�/�S�q�o�+۶/a����܈�6qK=+R`{u��4B�rS��@�4�E�rN��P�d �}ڦ�I�AQ9�Ʀ)�[��ڰ$_�E5k���3~'3��ogց�)c���)FG#�x�}��vlQA78pX�����ܲc�qP�ܙ-��=�f��5�Y�ާ�_3�i�Z�=�-+��M���75%D)���\̩�[3���	u�N�Qyd���J͒O��)�h��b�]�P���|���D�3^�e�W��6�����`F���kF;8?m&��;ә	��Ƒh#RE�?R?�iޗU� xCD�=-b�|x�,U��l1d:�Y$By����с��%��[&ܱ�j�w4�.������2�2G�i��ϘK��O{�aR;��	��Y+�c�Ͷ�O"��xX&M^���緡�QՈJ��ۨ��xdє%M`|��8-R�Qٵ�m�d"z�n���+��h����C��s5L�K?�R��_*��8�3otB@��  :�*�߄^b�'䷎.������\)���<iB�><:͝":�b0�� ��Q�[�-S�J ��@k$�K�[�]f�
���������aaԃ9�d�X�_&`S�����Zx���yF6��O��D�kBjX���=���^	禴$��h���`�N�:t��FOU����$;�{�Ҝ�ŀ.�\v�a���q�[�΂�=U�l�p ?�b�|mp��,}���3U|�m0�(���<ߓL���L�f��'�3O�1b/D�g�U�t���ؙ;�����d2y����Q2Eh��l�$������.��]Gq������$ז�10�oE�y~轥5�ؤ��:d㑹i�l6M����_}��s�N�1���/Qy3�)�Ju�Ӆ.��=Z����)�n١�
�a��I��d1�,�t@�_P��a�#��Z5@o��wI�lRQ�}=���p����$�(���l=�g��-����m��v__�������h�O�(���|����q�A��4>�S�a�QE"ʩ-��Cl����*���;&���3�g�^�q�	���]��3@7Ą%�if�[`E�qA�o!{|V�WL��T�tU����DQ�9O�*43�q��Ad�.տe
�i�%`�5�?!n"�������A\k.a�׼0���iBn�>L.�g7��&aZ��`�I�>Bׯ��:��z8���N�s�p�\��f?r������#pܤ�1$t�� o�z��n�M��x`����v�� Y`V�r��c�l{�I�繺D��2�\���69��U�/�(�/�H3F�`Obk��w����p|}��y0	'���MM�bH��0L�r#K?A�ү&g��Iw��#�m�6V�5nVבݠ���:�T�]�H9,�H�%xVk��q����u	t`Bm��iN6X��Q�Hp���%?��W�70|z�|�Z�y�m��ǒ�"������J=M���~��l���6�mu2����|`�+�{��&��r��3%���I����|j�.��K��R?��*�@��TY�(�s&�\{�lz: ��vi�
M�u�A24v��+@����� s�T�q�}SPm�$�=��R#7~_��	��ɺ��&�֥��m��EbG�׍qsx�<�M�D�a��Vj2�I���?1.��ޮ)��������"-��&CY�/�[݄�w�Ex.�h2B�+1Lut�W�?��u�l|���^���_��G=�F�"�qڧV6�[���К��ISQ��[�ˊ�ߗcB�c�wxE��0��1_��/���V3yn�eFe�v�T8��Z��:�R��^��(�����W��|���F�A!N��1
߳&�Wv�#*�J���Z�<W�>���x����T:P��~g�2�a���zK ����5kX6��yG��}�i��CAK*��&����d��Qy�4 �q��|�����|�ݪ:6�z��ŀD���~��g-1i��۬���n�ka̇�Z�ߗݏ��n�|�m|���U�^|?E��b�U���s��0����b���#��Q׿g�G�^0�̎�Ykj��E�Q�!����,���([,17�S��5�J��Rk��w��Q��Z����f�{m���<�u�'�,eM�9�$Ԃz��MC�&���k�Y|lL-�*-�l}��r�X��E7���K�s��_*(	��%�䥢�ӹ9$u�p�@0���N�7�0�����a�xc{R~$��k�����P�j=��V����J���c���%Z�ͺ��42�&|@~�#Aî�ĹO@T)4�A4�Y�8
��`��谠G�8cB����`_J;����N���ڀ�X���W�>X1�VB�/��iuC��v�3T�o�o�E�?6!"�m�!��uY��W���a�����rJW�Х~#4��Av�S;?^��[�G�	} R��JW�\��H�t��������OO��5c7���b�C�ك�ľ \y�I���Ѐo�n���`�neQ* ��@q����WX���n��YS���PA�|bC����ü�nO���� FJ$=U~H���
>1�S�w�d݈r��ȗ�e���9���u:�=e�C��6���Q�G�˽5��[]���9�PN/W�>NJ߈��V��#"�΀��~�eH$�2�}�K�>����V21�„�
���T)��iV�E��}n��V�̅���	s�V1��"�JЈ�O#ڣ���"�\Z�sC��@M �qu!l.�g�ZƼDc��&�A��!�DA]��xp�Ɇ���U��r�v�<�r�g)�����+Gb&*�]�'"����"7���;��\k���VO��_�4����%���_Nk���oL��e��$0��kT1��k��0�̰���rTkI�e�����E�40 ��ڞd��
H9Y"OS^��)t>��d!K� ��(X<�Ayl��,�4Mfd�h����0���Z�E��G� ����Z
���J��8RNv�<��@8y��Q�E@W0P�?�<���QP�Z�Ԃff���n=�n����-nqQƼ1�#�����{P+��&T��N
 �`庅�!nr?Ϣy*(�S��kK��wC���Y�˽{\�X�Fp{J�*?P��U�(��Z&0��֦�@c����/�ȷ�'�$�;2Ecܛ�1u�|�:�����Ai��#CiωZ���k<�z�"&��GL���#Q#&gi[]3�ʌl��u�gU��*���,Ո����A]�4��F��F��	����/B�l�Ǣ��)�In�ƪ޿av(�5�X��z�륽�3��	��wP������X;(v;���;
���s-��X�6�����������W`�'��7�*�G����E�ŕ���� 
��ͪ*��������f�5���V����B����T���ZB�#���l��2�S�W��Ầ":_���?d��<��#� u�������L |�P0�7��v����o��<ĕN�-n��ڵ�j��r��!7�w�m&���F�`��R�V���"z�|�i�!ua����	��=XW�j��Ś�CU��1����F��Z��#IT��W����q�˃�����B�J��(��g4ō�l���e�ٮ�'{ge����Ҵ*"W!-!�B���]�Q��X�7ꮧth*�p�����L�HD�5�^:���A����*�Bk�����e2�2X&�[q�ޯ�W�RpDI0���Z�5���5�ɝ���� )g@2 �M��-��ɕ��4R�SB*xvcU���,���Al=�\ma����.M�J�z�K��c<�व8��O���c�J��6!]g�bL�(�z$~�K�^��~0 3Y)�ڝ�vB�q��(�F�6?�1�c��c}����(��~�1�,7��ѳ64��ӻ��Ӌ��䞏SH�gz���?/ >/-���(U���c?I����/N�Fk��b��ZS{X�7S�|����kk�r�²�&"
��@�S/T�:��M�}+3h�pn�U�S�"����T��JE�a�[X�)�`��~��JmC��%K���{Z�qJ��.�6&���ġ�Sǀ8u�|���H��X7~'6����ۯVЃ�0��Pz�Ŷ	�6C-cPU�Z.��<4�r�Q��4�!҈�/�D=�~˛���P�cĬ��.:�ʖ�7��b1�q�ش��bF��|<�t�(^@�����B�趷������� >�Lm�{��j{�ew�7>�̹��wW%X�P��	^_igH��d��D��l�ВKT�9[��!s�U9Q�]��[��|�M�軱�iH8��}e�MZ�h����������(V*����hb�J����}웯�n�M[�����e>'�m������{?�J�>I�pºFy�ЪfF�i��MM�d�F�i�n�$@4�^d�Fμޕ6����Թ��u\���9���wK�v��Ū&� �dT�,��"#�:�O-��z���qg�� c�`2�X���A�xV3;����z��s������^T�8��uL��%7Ύ����\(����F��:�J&k^Փb�)�`nop^�#��V��`���W���iS!�.��Ĕ�k	�1|(hq?���ւ��ƁAo)W������߽c��	bqe�\^nD�����ꁤ]��� �I�t�N�新X}�M���΁�K7�����#Ф�p�r�<y^��Xq8ʶ�6�kT}j��D�W���`�<�~S�]Cǌ1��S�[p'��iW�s-0i�����%p�KkF2�H�C�ܮ����vI�XX3�ȞUk�b�#��+�U���Ś���<4����/�ja�	���N�&1*ҧ��r�Bk�h$�s�BB���^�@Җ�Wsn-���:b��+��v�4»�V{9b�+oH_�0�yh����...r�+����v��ݵ��	Q!.%d�"�3��/�J@g{*;S��3C_��|8z���R����T����fp��}(�ՐqÀ��I�.��^cL�;r�4���R�G�8`�V:�i�c�w�m���#k���x��l-���_qޖ��h���3/�?�a�rC^[������k5��7�pĞK�t'B /�1P]�E]Fx�R��������U��y+�[<�'OhF�B�������K���iO���D��߳������%��w~�-�̚M���ϼ\�b"'ŏ+<vq��͙�4�Hۄ� ��WMGQM�k�=����)*�j��4&d��.�+ FcW�N� _?-{�O�y�SȌe���TC2�tw#r�vt���\]��y�[�+�I��~�G�f�H�s��Z��R��Y@�ѝQ��L�ѥAS[�KAx��uN�4�/IU�K �4ԟ�8��������ja�C�A;0bq����ޅ�e����m3DW)[����ۂ���APz����>��L�x�z����@"�N�z�,b1�L��f�P�6c�k)�@q��B$��*�1����4����j��s����!��m�a�x�Т���T�D�w/��!,U�dIc@�����wp���`&8���D�����x�eW��*\EӔ��̊l�q�*s*��+�<,) f���os�^Wpb�gϋI9�	\!��m���V�.��z�B�J����܀�;���o�R	��,�C7�V�����pbIX�|��?�X�|��0ڄ���liuzr�"�HT�a��������K'�»G�u�=f��E��39�@v��G("<�okkx��b%�B/0-��$b��q ���������ҽe�V�T,��E �n��Qǖ~0�<n��}���G�f�=�G���GY7od��U����
�̎8���R�G��6���ƶ���}O�!��b�|��x�.�z:4%ݸ$
�[�YZ��]��.Xa�v�X�k�����t�Q���
b�h���#��{�ja��۵��J \D�:F��w�n����R�
'�V�i(��;D��X
�oX���7ms_��f(��{��D�ܾǇv�<�'��2/���y���y�T9G?ri�E�0ι�'Sy����ޅW���`ϳ�F�99mht�i�^��������?{�fU�-М`����ۿ2֝��9?��z����Io�]c4$"�C`��T�H�^��tn�c3�
jYY��yՀ�-�ߵ��ݨc�Ù��ar�7��2�qk���qT�	\˒��SY� �R��f]�ק%�8���m|�����QѸ�,T�Q@W��B������S�[�䦞����<#�wN�z�p�8�����0����b`N[�1���u�N�ڜ�ύF"I�rټ6S"�PM��?�����w�j��"���칅V��r�";�ښs~%�2�AX������Ò�
v)zZ9#����"����n������0v��ѡzZ�x*�p3�W��f�ݾ��*@=���OI�d0����\���H�w��雒1�*j�H��A��8����Wh�ӗ��7��42���J��<}��S�4��-d���v�b0x���6r��׊s*'�ҒسB�掓o��Ԑ��/�ڙ����$H����05�{�H�Z�YM��K���M��Z�~ �d.��Xs)�@@c���}`�1 #?�x������H[>X��X���X%�AN@l�Yh����+\�_�;*�u�/+b�ᝑ�y�_�EW�l��e?C����z��W@2�
XY:��<��M��c�2&l��SG���ldA��V���<�w`�R�W�Î��ܘ�J[hh��_j>!�H���3�)�@��Ņ���JW"P�#0�ȟ���3(�]@���>�W���	�]�8W��`��L�����N{���I���t[Kb�N���|Չ���}D�C��c�?>h����.�)�nӆ.B�2,6�����3��/ʿ�V#,����&�D(������5)ۏ=�.�e���6�$��͞Jq�Cf��j���g�H�w�h_���b�E}7lY�	�rǌk
(���oD�u��G�N_�|;s���C���DO/{��W���<F>�_$��g�>B�F��'�W'�S�^CP�{� Y�+�aV���XX�;zK6���v��'�*�H��w�������Y���Rʹ,��Z��+g!i�*(���A�`�K��>�5�h�yܓ1�I����E�B{Pe�u��o��f	؟����m"n���ue�,�B,b�a�~��W���BO� �&�!��92f*�8�HhtyJ��T�����I�_݂���da���D�-ps�cJ�JY��?T8�j6���?WܾZv�,��͕��{�~AA�gi���m�v��������J�e3����>x`��X)�a��AXg�����������Z�%f��xr}j�R���uu�I���g����1�9�G�y��z�S�L���������[�=����U�c���1NMtv��[@�=��d`W(,��u�ۥ�K�%���}O�)� ��	��'F?�`7롻XG�t����]�&E�>�쇕�"z��R �g8Q���a�t���jW�b*{ꠢ���M��@I��mx���D���	3Ӎ�6��'��W��0y���c�8�}�q��DjS-bׇT�hW����0:�t}���D�1�����p0z(��<���������
岟N��՘U�~�Ew�m'��rI��(ѐ�]��[|��#�ɮ_�y��y�.yS~�ޫ#c����l�%�Ә�7<lL��l�d[|)L�C�k�J,0l�$)5炚ߐ���|����tԽ�AQ��;_�kwE���0����f6y�	>D���"��p6+v.f���A�?����|�(Ԋ��$.�@�r�VD1�ʜ|���Y��h20�� 6��n��0�����I��!VM�Λ�`� ?�0�&�T�q찲��ߡXadM�H�}JϿe,6������\���'�g���n�bN'l�|<��'�wM} �ߟ��p�#Z���KRb�;s�4&_gq7_{3�+V�3���zM�❸���$�^��m?��ogA��*<n�����i���� ��=J�'<rGy�B�s-uʒ|BX�|��xqŪ�t}�]?[,�Ìn)�{B��i:��������Q��4��d,�����H|Yj�6ǈ�埖d�5�-HD&�Gk�,^+	k�*�6)�g)7r.t����#A:,�� �A?
<����f[��L���3�kV`Hm��X��%��<	��H�c�ť~�m������k�ۘ�b�����؏���6� %�p�������=5?�. w���9/8��/��{I��T��EM�{��3���ޥ����9dm��c�^@��V�ї��m5��g�I��W��O��[��@�;jdO���r�T^z��Յ ;�BWE������@=�?��;5�k���&��ࣷF���f���vl�C������ <nH�n2�������{mB��ѕ�����!M�y�L5��mF#CѤ��p���W57&4������EV�n�vI����]�;I#P_��H�7S��_�P�譕�5�r9�˄�f�_�'f�t�lA���
:�9���BO�G㨚~Bo��L�'0�j�h�'e�w�-��`��j|7�3�/��=fs�8YR$��Z9���fU@��חK[RM{0�#��@ 3�#�v9(���>Dz�����"}3�����~9�K=�k��À��?���u�\�9?�}H�/��˯�*�G�򎳠�@D�Z��X��{�I�L��xN݋Cs��S��w���"C�C&����'%y���'�.�u>�N�ֱ�>j���Rݻ}�	
9��FVް/Tf�1+;>�~P"�P��	R��Ԋ��uV�MBi�����9&D*����J.�p)����܈��	�'*�'{v.D��#�	B{�B�� YC^�a�eډ��v5��P�$�ԕB�'&�I�ح���[��>�O2z-7�$��B\l��fT�Vw�ޑ�L�S��#U�̦�5�v����	��g�+'j�*6涝ɓ�S[�ӀA�;�}�H�(�|�r��0)�ꪱ;s��d��z�<ZT�߽��p���cm�g���K�rS�\����	"��{�8�*)\��a7�n!>׍��^�[h�:%�$.%t( q7���=�X�M?��݉�͇b��P�lU���W5G���3��,�gH�mh�R&��$���K ���c��S6��x�O\RM�z���b���+�S|c?��y)�PbV�Q��L9�zv�|}���J��\��+��,:��*�-ס+b$W�ap��
N#I�����Έ�o�i��Z7�oų�?x� V���a�P��35)�j�g���#��;t!�f7��ըP���O*�وq2�Ҡ�R#�:�PlP�s�Q�WD?��`�1m�ٍ���H������x�����+�n�?����e�N���}y�4��#E�.G�rjd����yi�T�]�#BJ� �%���T����R(�S���C��-"ʻY��^*�|YR\�[ĂS���|t;����[� ��$�^v/dwi�v��K#�Ӻ�xAUzˎ��ܲ�P�����_�����)IқZ:4��ȷZi'��Y��B���q��1�{�gb�Zl���-=!r..!ϔw��<�?v����d'M�L�	"U��Կ���P��ؕ��8���3�������d����q���R'�(մ� }�����%2��j�صz��>��-��=+!
S��-|�E���k^�w^\u$g��?���0��y�|!K���'@���{?��'F��+�巍��� �g����`��5K��a��Ȁ�.��#�����t"EJ�ߪ�w�?2lzHQ�u����vU�����A���'
!I�W�v���-��$����)���8G���2`+�{��2Īc�&֊C����e[�����,��u^��N�Ȗ%�}��/�_��/=V���?o�&�X���Iq>��(�2���>��8F�cU���ZEqΉ�	ϝIop|�~�����۰����R��7=!���>�ƋV��ΨǱ@3/H Ǔ�TU���j��46�܌�l�*#�
U{coźU-�����~1���f�]\=7є�X� 
��b��!A�gl$�G�*�gL�Ix���� �8��NM;��[�<T�!a���C4�<����w���B~���^�IN�N��m��B�	�m���g�Uױ2�҇���۱���茳4r����Q�B|O��ˀ���؍�`,R^7,*�&�u����:s�ʱk�����LL/-Y��xm_o�9����;u��W�Ϳ�ݦؑ*��h���Npmhw^�aD��⤃���&ye{%��:AoL!�$�w(́Sjj�R�z�˦��������h�����I�@�f��w�Bpo�,������F���_B�ٺ���\��ф��:�TA"v_@t���c�iG�!�x�fF�{	�~�?:��.'WV���?�i):61� ˃�l%��U*~R3�b2/?��m�g�����\>7ی�G���,n7�K����G����kQ`3�Oz���6���k�/�͍r��Y�Gk�U:�z,Yd��hD��>��+�#O��e�->�e�d�[��K����t�������Z�S�*u�{*C�P��6�Za�b�-�y� �_�[@�ԋ����~m� zwAP\yR����z���6i���etU"E ^���(�@_M,�ѣ8������>����=�%��\*���s6?Q�䶄�g�����'{���<�����~�sF��f��%e����N�����W ���s̸�-o�V욢W7��[f�@(w�d�Q�i�?�j�����T�_���8n7�ef��+�����}��;�N���,m���8-|�!��A���"�(�(�0f[�� �oXK��)Ha���p��o�t�i�#d���7t���:����5d��n}�H��!�Ͱ������1�K��Q��j�#� �=��OgƀZ3�Ҧ��"d�Zi���[wm6K����3q0��أ쥀�P#u�m���5PA�7��DkM˘��Fi��D���]�M%��n�-��+>�~�/��ӸD���e��7r�1�IrDE�֝�I�ed�����(�}�+E�YV������B��� �b�&����
>$�u�%,F�!�"~��X &�J�eë�$�{�B�Ĉ%C9��]�cϷVpߺq)��>c�i}�9=���� C4�VAs#�o�����N����ت��~F��I۽<���4gi�O5�M�`��Uѕ���!:I�?t��/�f�o�#�� B�V*G�:v�u�����pHM}��Ⱦ3>	���ޢ�"��d]>x��f��1�+�J/iH��Ċl-JTz:�-����[�e/��������Z�qp�R.A�ja����2	�����L
�>�p:���ݓ��1l�d�=.��jjZ�&�p|��ot��-�.��pP>�/�Ғ\�eL�:�	XhF*�p<2Q����[&F��cK0�N=%�n���}6)!�� (e�{	��i�[{Ə��GKX⎯�/Y{^	�k�s�́��^�0FƯ�j�k��"w?���c(|R���_��X�%fcu	0�g���.�\}��%�N�&����w@)��l�E���&� �4��ǆ��ۋ�i~CS���O���pנ��P��9����\�R�7�99`�\*��=��� l��%�!���s��*����F�/��0�$�B��<䃆s9
����*F>.�~���RֱQ�;�N��11c����'?u�ЅucR�D sl�0�}��>nQ�N{�is�⢕�Dg�9`�i��r���L��;ۼ�rԛ�9���b���+�&�N�ۋf)��8���N�����&`��\B�v�{}�=�-m"H� �8��iz�b�~�;���;�~�[ɱV.��R��:�Yv�*�BM��H.#�\�3|I(J}!@��"u���#9N�."L���(��W�&��w���������3�zB�8�50��ku���l�yor=>U�ND�|�� zcqW�Ӓ#<,T4�@(�9]~t5?�*G�%��Q�nM�r�\jb��gݘϻ
���ܕ�%�d����w*Y0���vS��m�û#t�CH��r����1^�n���AH��h���ܯ��-�Pd�-�Ry�%iA�ֿɰ`��~^�w��_���k���V]����Hɫ�>*6u��s��d(1����-��1h�ޡe8��5N���w�Mfbշ�};�>+�G9�;�Y��R�/q7�;`}w��dE�$fY������~f#%'�`�QD����*�΢�-�f%�[�Z'A�7�r���=�]��9���[���v���G%uj����?������b\�b���k�eT�ps�qgw�]�Pg_e\9[��=<��nN�/�_�h�:�6��6>�J�3�����-9j�̭H2�d�L��_�v�� ���W���(V1+\�K�"0iXLn��i0�R�^�9g�1)_���J��r�:������$i�4��,�*���5�G���`A�F
���U��>�wn��*iڲ�n�50
L�ר
��e+��P,���ȫJ�:A�e���+������/�ݢ\�e�V���(<��
-RA.X� A�N����e?�-hF��+�=��D��"���H 0<gV6nn
S}�1G�H�����22m� �o��4"9�a�Yխ6*�OpY��ie���q�ܿ��m���g/`$�[��ю�nH�an_�i{g�"�b�KM%��ں8����q?����|yǪ�a'��`9��`�O-F���+VvG��|�yO�9��o:t��yVʼc�_� �.\9-Ҕ���@�Ĝ^bV	j�(מ,��:��[�g:5�@�AW@����
�W,�1�|½�� ��ue{D�v,�_nށ���B��"N^�I�p��F&�D��h~��/�0�Թ�\�lA���w2��1"������s��G��p��t������1�S;��G��Dk9J�ɓ�?=���V؈հw�D�R7�Ʉ9l�z�+jY���3�*�@CM�W���~����q�GM'���#LG���`�!	_|c�cT�eL�ԉ������g��7P$�Op:Qt"߫^��8��o1T�@U6�?|�HCm;��8t���t�_�<���pF� �A��~��V̥(_���-[�w��-=���u�W�d=N���nv��Fo�`� +��$�{ɁM�(Ф��^�5����M[���]�Z��g���}sO�,a걥<f)��/�zuTY�Я��*��3��Lr��"H�Ԙ�~if�!����O�Yo�/�i~)+#�GaX��ܓz?w�('w�I�]D�)��G��\�]�Jw�b��
���9+]����K�z�0O�.)b2���p=�&Ȕ �I#��Cm�&����^/֭�XS+RG��M��oX�H�\��+��8(�i!EE��qd�� Y��R�v���a�M�t��c�w�yJ���RZ+рA��{=�3Wߨqk���E��D��WF>v5�D����{i�I���sb�Żn���/����ؠ����"Sh�&դ��V��%����9w�gLOA�~��^jv��5u͙�ȅ@�~1A�.�O��Cf�V$�6vloL�XPT�"�����5˂qv�����w��~>a'X��v��;��֡%iˡ>.��r��\<|8��M��*A�����y��h����C+Leoa���|
Y�l~���uP��6JE�鶌�ơ���Yq7���E�}�Է�;�=�Y%DM��%�D�m�G���N\��"�ͥ�CIH�m���KVs��=ࡳ{t�>/p�[�	@�4��k*q�*��PY�#mR�	���6|�W�r�4�撇ȼ�堑��mg��"��-f�F���Լ�����ZV�� !U�{w<��U;���������>7 ��H�:e���0�>TGٝ Z��}���39mt��U3G>q_�L�eh�+���� |	{�-��c؅�v�X�XL��[���V�r��d{�_������WT%�=7���gmmq��Q��<Y�$I.�̏���B��$?"�T��gP�=ZKL<���>[UR���!�:���@-^?�D��,�D��gghT�!h�#�S��d��=��%7���*��D��b��
�%f]9�Tq�4U��G�������RT�0__�f�l�?�R-RSbl�
V���{�A�[��2]��2M%�� �m� �%*ځ��W8�"׌Y,���9�����]�A,q��s�z��}gL��	��0"W�#�"�N'	��A�"?�m���n�{�{�Z�-���CT��Q�Md��8��rc��O�^I=�\���JԤi�Mt�mx����%��`ht��/��M�B�:r;I+��;��atR�i���h������Lz�wY�Ɣ��ǃC��*f�-��+��D��T��cb��4*�L݊LC���|1Iq����p� :��Όw�
���丹�À��F$]i~8#Z�{��Ѣ�憮zUZS��gA�Z ��!����t٧�V�<<s���jf����+��R%&Tyd�H�=玊�/�/'A차O/�#E��O�^�즭	op[9]���N)�H�?�f�
�%%���-���U�*u�H��6�ePCAx�2׋CQ�P����2�V�P#�]�%���"�ĭ���<D��RW��T�7z�Ƽ��B�����Q���(+פ��0�e$	�Ѡ����ѕ^�� �	O]ڻAhX~�
�V4�Ríc񗷅%�.�A�Л�hS�oo9����^��� �l$\3�4SD�c8�����g��  %t�楛 �ܾ*ݏ��]iPk�Ŀ벅W����2���U)p1��	�u�Q����j���}���Tց��(X�K�x��!&C���B���)�D˺2gڝUё�����\�Z_S?���=�ˎ`��xZ[d贳�ݠ)��lM��:@R�:��f���Z�pn���T0�M$nT�����>t1g��ϵKCh�X��1�x/��o�,r��"�1�����f���1�G����^,5b�$�&T��Qm�tz����#�����И Am�s졃I���bO����K��+xm�]�&�5� �2��k���<OR�,�����%4�Me��r����Ȧ�;�W4�u&����/���;��#��������'���`15�M�[�ݥS�����*F/|i�����N������籎�ŝT��N�>y�����?��1z����INv�b~fkQ=�jOy�P08
�P`~���g�yٴk��`��������JJ'RJ����uvEwx@���S�]���i����A/^.�:u�Fj�@B6y��a�MS����%B�5����J4�yZu�Fi-�H� �3i�)�������R*�b֠�N���^�)�w�Ѵ��пW�9�Ʌ������Dy5��q5"�=�u%Z���o,���Ҟ%Hx/�Z���h�3* 6D�t:^p,�K�\�����%+�u���������rT���T��>�	=�n��C#��<�/j��r���ȪҎ�
^��S�?=9��pD�CI��_�Bz��gX�Ť�I�Ga��p-�ׇ�9&41b��7g4ƒ���~_-2��!��2auUS B��<�)P��gb�y��֦���b`9�� ��0�)���)6�%L,J���TU}7LW�S�c�Ƀ��:�4a��H��O�Nd�b�YJ��Gd�
L~,;�,�p�
^6�|�����07���S�1@jy����b̜ߖ޿���nC�N(M���,��<u�\l,{w�O��#?�\�x���"4L��hz��A�	
�'�@	����͹�M� Vz�޴��-yb8	N�g�)�O
o��Q�2�[`�q
Hh�]ȁ���b�
�}4C�~A}�]��i�(о�#�}�ZN�-��meS#�%e��N��Vl]�xF���)���	t�b?ά�9QQ��F���-��N��.��{r�D���0p���RX��ѕ0e,�p}б���fw�h�&d�~@����.W`}[�7X���9��N���\lzk�2�e4���wV.�`��M���&�6V��#d��H���9���}�!xF�� p�^�qٷ�{O�6��6�ċ�>D�V�vx�r�>�)õ�M�P� �J�9E������Bؠ#�|)g ^�ڳ����Yw�5 �o9�׎ܹ/w8�W@�>u�zY��B�ھ�I�>U� �����_	���߃�
���glܝ��Gk�XΗ���>	�fM�zL-h� �h�G&/��U/���b��7���e����NF���[�:�js�12�
'�R�����#iO����*/�ukYb	�E8��gs�Y�<*Ǽm �C
��e�s��8r�\E7g(2�:��C���t�ޅ�cV��u9=cSo�:CGK���}<MپK�) �RLƖE���&�V�=���J1%��s��/AÃ�s��w9�]����1��d߁gh�/6*��z�4$L���|3^$`ɨ�!�/�Q�R���P���۟�=
��3)ц2���<k7�zA���-I�&���������]4^=37�+�\.���ŷC�,g�c��]���(���O|Д��{��Ϙf�	�
\u��-�M�&�V\x{�8���2RE���7�Pq��e�@�T�4��j��4�J=frM��3��5)|K��B�����W�C�hj���E���O�=�އɅ��p�`S�E�u�{V����7)30UfT��`��|�P��j�+�΃(a�IЮG�%o@����e���SΡ%'4�"}ՙ��*��N���i|� (�*ùzϢ���Lt�Wg�.i�&�!�ƨ�އ�D�<�H�@�u]��!cʔ��Ѧ=�ZfN���HRq�R�d�V
�[+�xDE�t��Ub]��Fr�v���x�3GK�8���b��ѕ�W�|�~���c�ӌD
-�����Yݫ��V�ⷹ}E�V���A����=g���4_1#�h3D����!*�� Q��3�%A!����0�VJ?AR9��@���@X��@���Ez��	Z�V̝a�0'�UJf �L��B$4�����Q��	�#���y��hش[�:�i�F��q� UQ(J;�9�\V�>�P��\%xL.<�p��©#U��0mn��9��"	�LΛvfS.3!���ڑX8���D�e����7v�-��j�5#_�P��h�by�)DA����2A�E�Ќps�c� �<�`���Ɋ� �l��5Pݚ:"+,������p׉LS3*�nF��%��j&�uRcs�?hi�]IJ�(!�����t��P�t��+s9�r���/�\�R�(3��E���f��(�ƕ�s0�����R�*����3�倢��B�턛����@$g��:�;)�P�^2�#�e:�h�'�J�RV{Av�����B��pqNjP�Hvf��`����kB������ΤC����1U�(��N?kT�[����k��r�� ��\�%��|�� �(�Φ�4dY)#6�ٙ��i�6/�M�0���e�#3�v|F肥��������ٿx8�+bs-'"{�cN�ȁ�LD�*s�֞hɽ�y��g`RrG�{~�<�.q���0�mi�XEC�jp�s�h|/���J����xRǸ����2�q��o{������q�H{���.!�}�İ+�� $��G���i|~�$D��B�v��s)O�f�~�bB[����K�>:}�y9#��oO�էM��I�q����T
�䅤���=��ep�(�c���<��������5'H�ftw�����m�_��\z!PCJ�S��TU,$P�&�*w�V�|��E|�cY�e����2}0���Q�)T{�U =�[F#4+]�1�X�l��w���T����m��0+������R^��?	�4ka��~r�Ht�ԛ��w(�IU,���>.�W�un�%U���p1s��u�nc+�j6�qAM�2���4߃U�L��G�'%Rة����kfV]�N�zo�a
�R�7�֝�O��Vu�rC:��P��T��͔��8�;c/`����Jj�Z!��cB�S����=}����l��4��P�U�5�w8o�~l��ԣ���RY��+k���O-�"��[x�xI���Y(���qK7C���y�R](@�	��ݙuYco:���Ao�o�U�� o�� �'+EjCU��;@�a�'�[�C��_=_'�Im��W@m 
�[��8���o� |�d1~��.��&p��r[�7�i� ���knӧ��kn�Ǟ#-f�Ë �M��䵤�?��9��VV��	k���X��4-%�G��馹�@�Bmq~��B�;�M<�s��n0`�t'��ɨڻ���٘tԍ��a�ǉD��.ʘ"U�݁�Nm�z��n;� j���|����Q:|o�ٶGR�a�p�+�������K���v�����^x<z�����{�*�Bso^�ZC�Mߙ��,��J��TFV�X^V���0�9l�*͒�MN9H���|�w�S;�#��B�E�AvYK#���'���v�hVo�+U�U��'�ңJ��)"Vs���lr LG������ah��V@[po잙�1��e��t�c��U��9L��6��VC���Fq�����55�|���a'�����\�=a0����K+�7bDa� .\��:����4�ua,�5�^��5���y��3+{-N�	l;,���+��=�&s�lq�#��V2�D����	�-5%�������c#���q�n)u�,�U�)���B?��<�?���,E��q�?4���|����7�M2�΂��bC��f�\�.C�S��7�)�7��VDJzHrn�ײ��5µ�k#$�G��Iw�N�,c�۬���ON�s9Zqʄ����\/�ՙ .Êk5���OM��`�����������n���@B��1����㟍��poz�Q�Ύ1��1�}�d�?�κC������-2���r�Ӎ}(x7���s�����t&���;�P��߳..�M��@�8%/�������R���Y˴���O12�+�薲k�O0�y�Ԯ~�3�gz�r�d�,����`�m]�&@�PK@rG�:�>M)�Ѵd�Ÿp�q�X�RZs�r�Z����b�s�
]�54�KGח�*�<&��7u�4n�4-Ƶs���;��0�z�XV���O3�?�m���QeDw�k#c��0Oί�%Ђ�A�Gj��7R|����6CO��ҐQ� @��2���s��/!�Y,B��D�����o�+>�=�Py����2��N��ۼd�^ۈ������� ��e(�L��#�?�hV8m����=���#:�ƈ�Z۽��H�a�:2A�
s��0(9+j^:{U$-��J^�8Pp�	`�����ڭ���ws�Kep�i
 �*��Ȍ��܊�fr�Ek��K���ц����_�I1s�$�1�Vǋ)c>�x��r��E�z/ܛ��v��c��r�V-�x������AR
&d��uq�TcP�	�)=Ϝd?q�ʅ�&�"���iy�ƌ{o�fl��RxT��VKe���q��s�<���2c���'&�$#sp�fX���ŝCC��
���f�-�P�eSă��ʿ���m� ��cv�{�:-�h����^Ť ��%2x6)ms��9E~�j�}�5)C���e408��l�*DV���&jGcW7���0B ;{JT��W���8������l�����|�a�_��E�����\�)�^L�1���N�I�s�[�~E3BUN�'�S�=�4�׸� �#HlJ��#>���}��̈9b��3~�;�1�h��}�ʬ]��^���]b�$���ؖ�C�fg���l�)2�2.��/�\����a3�َ���0�(����u���JO�J����h�@2exY��/��<��x]�NBA�%j��Az8v�qv��K��Og6,�T��l���"��v�H�|F���9 [Ǔ������I�&��?�}��k�A��ЀZ�/;h+*�tu&�f�Ӏ� j.�;��J�;��W,�D�❱��X�t:ec��;Y���}��n�?��������F� �m�1�c˽�+�d,�.�S`o��m0��j\!_�����4e��:���O�~'#~�Oaf������
� ��Iu§}/NJ-���`*0C@�V�#j��T�-�Ⱥ�#�q�*��J���F�H����Whj�����ir�O��$,��C<b�k:V�$mM6�Q0�U��a�1nUX��A�[�n" �nlf��X6��l�������Gb!
� ��R�Uߚ���I=��ҍ�Zk�ypC_���bxq���Ss���C���]�_0щA�&w��QJh��.,7���o: V�l�FjSq�����006�q�Gk����	�L����R�<�b��(f���&�6��`?�R���}i��>�,��v"K�bN�k4	�Г��4�ʃ<���x���8�/��b��d(X����> ��f%D|��:j߶a��J�R��7vyK����?
�z&�����*���}�Ww��bh��&��xA��ԃ�
6%�a��<@�F�M���@4���Q���i�RO�gw�%?�4P�o:����R��6� ���l8�E^�����b-�:P}�o�j����v�jtD�g2$A�l��'�7x߹X�O�1A�m�'���ẖ�~ժoI�aк��aM��8
��!m�����C� ﵤ��e�ۀ�:�o�1�I����u@;�]#T��Rn���2�Y�m�;�⠅�bG�!7��/���5U�݋��m��ٵ��^2QZ�E�owu��\%�m�8Q��m�&#5і�����[� 7'bb�?�?��Rץ)j�CP>��*�wWy��2@̃�M��.�-�o[l�0��d8z���4E�w?��c���)ܭ�G�%d�3�-���T��C�cQ~cJ�qJ{����`�9�j#�Y�"�xM�
��4x�r̶m�7V�F���U�u\�w���a�i�Y��F�q�G���e؜O�=V�D�D�bYtx#��pQ�9�Y�P7��26;d�Cn�X���ބ/��=��\��a����I3iA\*<�5���RM}�Y��`&kP�7��J8�s
��d�;�9��(����&�&�~�nEa�iA<�}��//�GRNrӐ\��XN� ۖ�i(��K+����64c�p���td ���؂�p�� �����O�n�c�w=�$��ِ��ɡz^��?T�f%N���e�>H����@5R��!�c	�jAv��6�����0Է!�����ws��`Ɵ��}��'�PBD*.CA���34?��
�#RwQ�8���L%�Y�����J�.�v�4�-���[�"zG�vG@����B���5���'�hB�,}����HSM� ����%j��=>	ة¿'�>H��#NH�m�-�����������[B�p����S�B@B:f��}{��s�����	9zҝh��7���k��tW	Ά��{n�/��w�`�.X9���AzN�O���iU�4�����&��u>,tqtѼ�R���bD�;�Cz>����*�$�����k�a1��� �0j��9_J�/T\��}�����)|�M.�E�t�/P�F~�lR��,�j&>_(��ޕ��9�L��%��n����?���Q�$�(uw���6�'��ŗ�	�ܾ%��HI��t0t�0���d��f�jО�)9�%ql� �I���p�|��N.Ǥ7t�tvB�t��jPE�d5��q����R��
^d ��"[rQ�f�@_nImo�����݀.�s�˲L�<1s9�������yE�n�a_��3��xw�]���6�� �/e�ϑ��|iZ�w�̷͜3��5���!l����O�NE��}Ki%͓ ��r�\e�$�Ix�24�.Zs���\%T��P��Vof@��*��5Y�f�% F욾Tʧys�)�"Uva���ƞ�:���>�ia�ws^� ���v��
�7.��"?�ŕv�ϼ+%9�j� �{nNN1�Yz�Z��~bZ��f#�H�Q�m���\���Ӡ(�FxS!�}���B��(�	r��R'����zbH�A�E�LnY�陊G�]t}Y�f�P]���	������ٴ0$�%�eaGK#�jB�m�h
�'�H����>��S͑�X��ə�c,I�{-����x&�&�W��_����Q� Q��Nt}�������WTgU�Le{��"� ���k����Ӊ���/��T?H=,�6Q�8C �T���x��R��鶍+�樇?]���=��m$X�M��3b���-s��Ų��j=� ���Q���u��k}���d�4�J�� �4W}�qY��p&����gt���/���K�έ's���v����1X�d��0n/�]b��ݒߚ�g;"��_�W�b��nj�ҍO׎F<�U�G�/�g��B��ݙ��=������B��o����zi��c�8!<���-8���wH|盛`�5e��3c��ur\v������Qv1�������[� �ѹm�7�gѪ�̕� 0 �foK� ݕ��UtM��-Ǥ�0P��n����tmj�#o�4r+B{)'��+d�<�W���8���R���!�7�:6�PH�� _�ZW������Tv��닍n�ʃ�C 0��ȃf\����������N�WC�(�L\\�&ۀoR����N�C^�dg[�\���.��y���60 ��V\7��2�|Jd�*=�;%r-�B���m������8,�#����K�O����?C�N�µc���p�y�>���1�j2d���8s��!Ӵ`�P�Q�9�٢����P�z!�j/�x�~#�t-dW����z�M��b��K���� 뻛9y��W)]���Im��ȟd��18*j�Q0񄋚��
ט��w����^�kM�1�e��&�`�O��]�u8FJ�;KIeImg�k�μ���g�f(ь���l�I�Hl /�6L���"��ޛ�����D�'�.!WP��
�����F5��p
(K)Y���;lA9����^��-[��Rv:Y�A&n��64�`�=z4	m����������"A6��"_�`I��,��J"z���ѱ`2\�ڦ,_�o�<��vUe9>hm��CH�Y=I�xX��0kԦ��OT4ʠ渄��      ��S�t:3k3��<X�5�~�X��yPÂ�"c���������2�ʈ���(�$�6��T�d�C�PyF�4�to�I˅�=x���u������V�#��4�;�8Y�-%�Tl�')8����>q�>�+;5��ܲ�
�WxQ�x��z��@AoQ���4/.���Xo��_Rw��~��`�f[QNL#��>o*��_aZ�I��J���j�7��mp�Q{N�>�&�P7@ސ�z��z�����v;��V����4s�0%j��n��
�oդ�mpW�x�`$[:H{>f�*ϫ~�g�Y�3k̖	�"��B��e�WUI���0��6���B �Bt�v�ν���W�0��Q� 2�0o��څ�HBr�I葰��El��z��}��pNyx%��+�.��n_xe��=����E�e�]~ٝ��4=�VS���0���ڬ7��jkp�v�8�iFo�Cx����;�U�����<.t���`Z͢;B�!f�=�-�l��ι�V�aw�]M�ө�%#k)u4���/ZR�,Qw�c��9�  ��>ޔ��݅{~�9@��N�ʹ��/y�׼T��:?]��K)� �ħ�]M{��j��Ȯ��سU]/��WIc"�1��|+����]�]([Z�LQ�a�yg��8*Y�T��l��=y�t�0��22={~I�w���
W��~3���E8����z�c**�ˡ��d�_��KG"
����&��3AՇ���:��K�r��8VHTՐb~����������s4�A]J��͘����J{�j�`�l4?����:k�^�;�Pu?�(����H�]����}��G}�Ѱ �U���U5D'�g�ױ� i|�1��٪�����n��e㶂��3���%�hG?Φ�,E_i
��BZ��j�bBu� ��	#r�P�ۭ~@
����+��9r��d�?�ǊPOK�r��/f�j�5���WX&e5C�4�>~�3e�����-;n�,�W�K�se��ş��Xz(;�ʂ�g b�.�J��઴�_tWz��X���� &5��J���2��,6Y�a�Z�D"�ե��K#�w#��#�m�����]
�������Sɬ��Z�)�/��W����e�=qr�D��+�.����L�9ל�T��p@ו�B�����Z���5ϏŨ^� ��y�������P{��g�Q�6��q@�|T+��lWe��k��w� �vR��4�I���C�Cx�K���r(�;�ё����������6]m� !��r����8U�HZm�QG��4'Y�#���V7\s�A�a�3�*i��Gh66$��6ʧb�Ό���EY O�/��W{�F�!F�ig��Ë��j�π�s�"��NGͲ�9L3M��]u#sU��6�43�//Ϯ�U��j�R9�Co�ř�8z>��E��B'��kT����W��HB\����ۋ�%�w>9��m$F^�*�	�'��5K4�Qhe7�TD�V��B \2ɥ~�g�3Y�>��{ �F�r�-8�5�������x��g�+��
^���
�u8~�6�~)��o�8���A�bM;'z����mk�) Z�Z&��;� �*7R�nr�X��+���]�H�ݵ6�l{\~v��u=f�+�^�`��i�`�}Š#	!E�S�����k`���!U���Y/1#zB����{9�ߙx���W��B@�aR0he��P4�M���w�:���CU�8ۼ�%$Hg�7�u��3 o"YP�D|�I����_�&�4߿���ᰵ��Lo65ū�"�v;�dS�x�(�s����&,���gj��,Q�K�@>O��bC��,�H�L�[>҄yh�N"���̚n}�~���#a��d\ܽrPZDr����B���,���W�̾���9B�{�h�vpu��4����- ZA_����<ѹQߗ*�b��j��F�y�l%��RUIwo[����ԃܪk'��)ېȄ��4mS��$�YU㴢��3�R�E:,Q��*�vHt+o��m:�Y�[�� ���e���^���-i��Wa���:�	����6�R�\I3<Ek�ٓ����f5ZOGg�蜭R��@��@C2������:r3(��n�
����F����ǰ'���J�,VB՘<%��R��<�LI��!k�]3i	��� B�)���V��Q8�.�G�`\F��I$�l�֜����.��֡7�x!(eU��؊�}��X�^W�s�~_:��٘���U�t�>�#+�X�����ELJ*r����DC� c���P)�q?I�m:",�)�{Ɋ&�w^��s����L}H?��կ���62�3���e�ӷ�OQm���z��[)ɤ搤k����&�=�<�w�"�E��wu�,](_8d-V���Eu�d	C�+̂D%��,J�1��kÐ�>Fq��z~pz����\P?�� pҪ%>�:<�\�46�ȇX$ԋMj|D!zl=�{B���;Y���e�|q4�+n���g:����5HKS�^�;R��4}�БV������$�[x��ܒ��9�����P��(y�^��3�J$70�c^+{��g��,��.̤,�lˊ�I�U�̻4���
```

**💡 Solution — `images/pic-person-02.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  ��   (iinf        infe      av01Color   �iprp  �ipco   ispe      X  �   pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  ��mdat 
&e~�2��@A@���롾Y�>�;h�D/��/Z)~��䬬�#�����s��3��I�&B���x��[OA��k�L��u"]������dE�2�y_��<b���\[~���ܶ��?%E7� 2 B
��������`e*���)?�"	�<�%���=+�+��4�Y���o4R��_�i&�-[ed^�Kϸk��#�:�����|����.�a���}E+.a.@�mf��p?5��ϑئq�diD�ީ6SFX\�'�&�.���e�zf"�U�s������r(Y� ���Vu*p�?˺%���s��3��X4������8��8�O.�A(%�H��c�g=c8I('��9=% G��V�VQ-W�=�/�[JV[[��lU~`��t�]��YP�{�e@�Tb��""�P|����/�?߹sF�n�9��*j�t�-M���o?�/s� ���˫ŀ���˻h'7�l�_�9�n���#����
�cH�� k�0�̝j��"N�k�g�	A����vIr�A��2+��,?Ԁ�I*�f&�yW�g5��s��w>�?���%��Y�A^ �o�TĿ�A������'#u+ )
D�4YB���_�����C�t�^	���]u�|Z�n�;랪m��G�(LiH�O��J����!�ݛ�\,��ɼ�NPp�TZX����y�6[ܨq�#�X)ݲ$��F>u�����lB,k�|�@��E�5-��{U8���Ǣ���߉t�"M�	w�U����3�?����2�l�U�d�����}���ᴀ��ٮAR�_G1~*X"|_ם�S�W�Z'���Yr_��<��5/����4/1�\c&݂�/��t~vƦ7���YŠ@�$b� ����q���i��o�>�Y,����!j����w;�H�8���m��1+�����Wʑ�"�
�:��+�U[i� m?m���(_,uJ0q[�7�B*�" 	C��;,ܔ=C�K�Ɣ�%������l����I�neG"�z�Ih݌�E1���B���hs+������؞s�*�r�3�=}
�����+쪷Ъ��c4Ӥs�(P������N��`�O��n޼ +b(��Ŷ��;=�r�o��+NAp��ü�I�z�x�YO|[�Q���*Н-�v��I('uƉ�
A��j�/�G���� �ׂAW����J��Y�\���eb[kT&r��¸�k��\�;:��aXj?���8,��y�[�-2�1О�qT��&��$�b{�o`����a�!70�j0��!ǉ�x9v���L�UAFm�^n<2��N�dP�IRG�\��9EaPz��s%ײb�r=�س �t�����*���.�VO�eo]�r}5O8V������L�M�UpG�^�ح����+�����%V_�x���}�i�|�Z2�Q��~������{��Ysp�7q�B�9�$
��<ޢ���7	9% �+iCGs
���:��i��5�Z ��T�O���Nb|��T���Kݪ]�ݑ����G#�r��,�MD�����3��}�4��ӳ��8�@�f'ǯ_��?�kG/G�������!-1��&�H1��%���i���b�R����(k}xd����?er�u����8�R9�V'cH�lB���n����^��F7:Pi�@tl�bYY���M[H1G��4tie��2��I@[��v)��'�I�o4h�d [U�p��xYR�� ���P�A`Wp2�*(	�Ý��I�NvjZGP�����`%f+�m��%2]�C��U̿�q͛_b	�(����ZS�eu~��pş��V7`>�#��2A�P�( 3�6���/-�A��OJ/]�(�r+�3��LFO3B��Wd���ܩ�7%�0�Iă�N�C�/�͠��10J�vm� �4b��l�����D�(��o5�MS7`��^i�(��B�p��׫� ���D�Nu����=yy�R��������"ͬ�&���q���m����OΧ�j�`t��8���TG���mE�7���p$l����.�=�Wm]*,�Co�T(7��q������D;>�y����I˗̗��9��K��/�u����م`ʂ�t0+��<�>�}�Iy�Nyc� �Q�?DiRչ�@�?g��u?��[�_੢f�2�yaP5q@���&cH��+,\ە��'N�g�C�Ew��c�}�	Du�Q��>�zl5<
�����	"V�4�֔�y�9_v���v��X�źV��x����V��༗'f�/�|M=��9@Y4�.��"�^vw�Ss��8�%�^E1q�v�r��_/n�iݓ�.2�����x�u`�T�<]�I(7��6���m��(er��f8���� �tpP	�?xݍ��d 4>�ȉ��\ܳEm$W�j=\C���
�ɰ�kR,��>�sI�S��Tv�i)�^��s��D�*Z�T��~�L���W��}�=�����M�6�e����L%�XR�������߹��#��5_��O��GM�m|�ct��CL1.�w�Čg�,��n9�Y�0��R��ث�k��l!�(^Z��ٚ���`��[��c� �\2���/���Hl����ԓ6v���?�є�����Ħ��T�h���k�%5��O}l8�̯*�_mDe[z��j(T���t.�F��E��bvz���X�#���lƺ���_��O��9�$��68|9StS�^:;}��\�q���=��K��A�-��$�޷X�,�����������֝=���7|̷��Zd�x���X��D�X����ޜƱc�VL��t&�A����/�O����[�|������j���1�/�� JE�oh�?+���1�8;�$�:��r�8�+�@�q�f���<�a�DX|�9�%w(�#[���a����yK��2�|G��(1[|�*���g�d���?sT�=�3�nFH	�t9��!��W6��J�S������s��,O={�v��I���TFyt���Qؔ�r�}:��7�thi�z�*��?(Q�5	F� �J�pHU���@]�Wo`Nſh��SW4����.*&%rn�‿�}m^�
�Q�$��{*!B��E��m&�H@"��L�o=-@.�o��ؐ~+�fAw�>�P{��#.:&��h���p�j8��D��8�Tv�hn��y���CPQ#��(����������ᄃ��+fn�+����'����|��4������I��IIK��镔w ��(�jX3B
eBC(��&�=�m8#���̏��W>�U�b�<*� jH� ;$������)
6K�/�9�c�!}a��,m���@���ᾙ��J���4�`�W�hI�,�~o�K���`?=���Ξi&�듄}�7K'�:�W~�9�) 6��e�G���x�e��F�E���+�?!�t�8|��%�ָ&���M�O� ���h����/S��Gl.:��]٣���-_mh�ѧa��Kr���q�.��i[�� =XѰ`�� v���e~̼YV��d>�'뼧	X�-�9�8�Hn6��!<Xz�.*��+��ozW���%���U��q3$�7�hU|Dǆ�&D��E�#��rԮ1V|�p%ZA�B��Y��P�-�u!�쩶p����ͯ�|"nR�T�&�c�69B��_�;��]W��xd�U��7@���yh�O�G���p�v�/�s�=������aX j�+���� )G�t�EлvN�,�f$�+�`F��v�rQ�p�k��WYve��_�;+�Y�7�jN��k�!��F.ˑ%�����<]�CM��$k�Dz�+gu�e@uľp�i;�`���j�B>������Ҳ��U�`5����r��Q/0sQS�@ܦ�TL�)	� 6`���>��`c�ߺ մv���F4��ohp��O[^���^��*O�.��EDu^����]B���n�����<�`�����Ȕ�!���"d0=3�i}w�A�a�_E��fal">�O�X��?4?�;��2��~��_�|U5��Q�����÷#�C��Ṏ}a�Q��޹�G�$p���`��:�tz��	]p��1��PMB]�J~\C�iS]���E��:��8v��!Zt}P��#1_�.�Ќ ���ə��1�G/>\Cb?��'�˼�}�40e:M�_���hݟ�U�5����W%�x�<9w����2_S�yR��8��;�NK�"��s��|�{����]�.���
uT��ӵ�����r��	��K5��,:C�l�7�"��	�R����f{\l�hiT�z�.Y}�*b�i3�@Z6�X���Ⰿ��[��A���^ԕ^<HD�ܿ�Ҙ��G�@��H?4-����\���㴼�W��j�0���k�̢�e��t��I�E��B�݊W��6���8N�3W��d�Q�J���hc���U�>1�k_���d��Nb�����R��5������t:3ʿ6�F�ZeȦ��#�R���E+ ��\yV�&q�;�8^R�.� ݛ�t����}o`���NF�}"����t�q� ��taq��ݳ��Y{@����4c��60�Y��ۦq���Oȼ�=D�&��cb#����v�Y��Y���q\�H��i4�r��d�E�z������_��cE�<ɤ �!I�m?t�2zB�Sњ]��5�=HJ��(�]�,.�U�KU��xFւ�H!��w�lO�����hخEb�?�yC
�$ο[����z��\gʮt�8���72�����������z���:X"�%7�@����~�|`���k*w����K�A��#{���4�[Q��g��,���@���R|�ˠ3��?��Jj����~�tP�R8o�ٲ>�o��Һ1i����	܏tdxJ1v�P�g7BZ����D�ڵӰm�q�W�0�[��םD+�Sa�Iחj6��@�I����l���U����:�`��*��p�W����y�B�"�P�������C���&NYF�c���[ �y,�̭q�s��;�y��ʬͶ�N$C�U��7���y/W��Bݬrv�l�U/_׆t[��k*Z�y�Vx�	�-����Z�TU��?������Y���7���Cxj`�$IVU���%�{�ʟ ��I����ft�&rY#�{çk�B��������jwK���>J����lo~��2�2d����=�S���*��?D5e:pͨ>��T�!k��,�nX���6��H�c�`�����E�n��d��ă'(d�#�sC_s���u;%E�#��;i�'E������C�'[���ef��K�+(T�@cu�5�q�H�
���m+JM���"��W!I��J)���H�>9�r�9DɎR�*r�7�u�V��y��7��`��k:����_�e/�Ja+��������O�� �dP��X���TZd��ӄ=�0������,FY��i����^����qk�}�M�8/�b�yN�r���zə�7��8���9����"�B����4���ȚJ�w73n�x�U�]q�h{@F��R�Cak�'�����`����K� �	�` D*�T�Ф� ��h�1f��{,���������E@�Z؋�@��^u���y� �dZO)`����<<5�w+#� ���IH�<���-��f���	x�Vm-�w��n��Ŧ�`�����\��p'1Q�rK�c�YÎ�"В�Q�Zx��WEkr��'���䱼�V�q��&M[aw���r��Ѧ��,��"��|nA77�TH��l_�$��_���w2���^<A�R����/�\����k��r��{2b��p�1|��!_�(O�ouG.�p�G\�L��4���$���9�BK�rU�Oڗ?���/�ox15��%��
�z��@'����	8�1*��f��L���%��U��su�j<��'-���*����|�s���®�ѹ&q�0Ƚ�����l�I"�:Yx.'=��}�B|6]�dM3��&���(	�u|�_�&����>��$�S+���S�3+©�;U7���཮}��i^\`^����_?̼�mS��|+-C��[]���T�����l�𗘍΁ �	�۶��6��|����Q�!�+R�o@g�w���t�(0*�!���A����Ik�@�#?o//�C��u�z)ח��t���؊@���>�.j�.nzj0�����l�S�@��3�U21�bZ&V@-ƺS���D�+F�Z�G��!��v���*H[���+/ޱSvl��[��J�y�&�M>^.���v�X���iw����"#��B46b�qi4>�0������b;@o����n�ejմR�㔻��\<=�q���a\�'��W5�9몴��euN����=��XC���r:3�/+�h?��VZLf:�����c���>��:�'��U�@�}]^��ը��ψ�(�\�{��'xO�cV �)<���	).�����G�ق<�$� �y�Sw��j�Z����y o7ϐ���ܧp9��fxcHӲA �L�P:�-��,ţ�zH���7L�j��$��I��+7'�h>,�i�e},:��IǤ�FZ�w�t�P-�k��u(��E�1 �[�wo6>�ӹvP��M�������R�{Y��p��vf�Y�(��Cը/U5�zB��(�6�3�qD��[���^��[��]��N��� *%s���5�)�H���5�@����T��dRyM�r�y�B�.��D*:?������SCD��h����+�|+?�:�`n��Ee?�I��έ&=8�ܹ��Y�f4��evfv�b�� 9����6|"�j�Z,H�wU%�.q�##��k"�)�C��&����~;�t>��3�ޑvƼ&m.Ն3>����4�s��C��b�����C��P�ւmu���||*�{���;�b�:�M\Pd�6�8�����Rv܃�Ϥ#�~�����E��]�W�êgX��)�,ܮ
-1�-ox�i3��B�(ѐiOWr��?�A9z��Oz<`��?��aTQ��Bwt���e�ΌSW�E�u��2� �b��SB���+$�J̆�z&�6�⥲�Ffj_��BZ����uu�	��_�+��#f��2~6�P���p�H/�Bgk�=�:��2�
g4.4/\a�|���ۣ��'�0 ��hƅ<1`�qHݶn�,��J&�EЇ�B�����t�D��^�et.��"5 �T�u�B��[>� �T&��?P���QgZd�t�!n@��wu� ·Ok���C�_���i��
�Mbe�����i��<��'���,H)�TD��&���5x����HL��k..��:>�v�9!W)��Pɣ�1	� ;v(�,�sK�-�Q���۠���oB]=JTϭ0�@��d)|���T����|<)'�B���Jo��ra����Hh!�J{�C���棞�US��-�HJKe�|��`.�L�L�x�-��>a,���3�&���Kפ �	O�Y�	��sV�V��f����]	l�d�K��<he�ޣ3=�y7�-ao(��8����J���?�+���3'�"�W~C@�\
fs!MV�}�ؚ'��:��.&�\T�7R��$�`���J��3Q 9D���ＥP��eX��95a�&��O���)l��B��ŕ�^:q��kU���ޗs��P�D�9�|��;�?�fӦE��̢ 쳴�9�q�6��ஸ3��V4 �20#�F:�gI��L�0�����=0/y*-0y�x�������� [�������
h�W����s��ܒ�t��;�	�>{�G�ի;#�7���͸��\�C��{&'q�MI�����{/䆸����T�%fOϱ���V���5p
ie�quL�|��4��}�8c"]��(;r�J+ݎ`H*x�?�}C4���0��AkMdUt���d6�@Vql5�'һ~�i��ҏG��[�&&�-uqmԺ|��}�� �dӸ�bA\�i�'`��v�[\:rz�>�M$ˮ�Y�7:�Wt
�6�Bu�g�I;��wFW6�tC$���H,�U�e'�~6
��?�w�ػ�I����hQsJ�5?t�3/S3�u��X�*���#�+�c�;�H�"����>V5������x�djЬ�;�F�Y}�D��m�.kh.����$����.����I�u������ў;f��;�
\�W�$��7�P��5�	mR�g��*մ6��E�¡j,���vzH�U�~L�?i�~���r�{<�lV����㭏/��<�`�E���S�Z��ܝ��� �9����7����Ǿ2|'ô�칎ގ��0�	h�o�CIx��<�9�.�|X�?��Y��ő н�Su�Zj��6���v):C��#��2�tu�v� �#&�X��;<bm����
=O�>o3�&��)�|�OWt6-/�h�k�>=ZWZ;Ln���%*����,&��|퇝E�U��]׮���eJ%j���/��уD���'����Vu�+r&�>���Z��lY�t���2о�c8iyިS��@�0���w2�L���G�B�˓p�O ag.~�+�VD���a�V�o�O����Wƛ`D��z�f��}�J��r~�|�8� P�k��`�$�?��5�Df�����̛T�bν��5@ɡ; 2n�`ҩ�:*�UC� V�l�T�g%��=�C:%�����P��3\��K��DXF�W��uE!�{M��*���ZN4?+zg�W��c�d!w-{0%�¤}B^��ߗ�N2�w�e�t�CTJ��&�5[?�P`�.��#Q��Z�d8-�z0�g�+�r�)��sF,Ύ����"��H�Y�)��|(ձD��q��Zs)��ȏ�SxE����E��\��ה�F��zyb����G���iU�f�:б����)�����z�i�l/�-k���r��[ �֚�A+k�顋K�v�����d:���'0���5q��es����{��$��,`�����Ӥ�9�6[Mq��u���p�%�	/�����6�X��-��B*��2�N�v��i{���*�[���b<:a����[�P��NQ���9��i�yl��C��w�|�s���9� l�9y�}*�%���1F��U��	S3#Of�6Ȣ�o��m�_���� #t�Mq��?�Y�����~�e�,�*�vk��|a��ɪ|D��ˠh�-�L�J�����X���D�!-Ǧ�I���S���k~��F�=�W��l��� B����P"~���F�is3�$�^�Gms���Uia����%�3���sjL�ŝ4d�z�+�u�W�"m�o�Nh��J��磈��%�����pDH��Q�h*�T�=1�l)6B} ��IB<޶ T�Ձ��G'�H)�y�/��D�Ջ�9�G�)�N�QJ�,�N��M3�WJ��2�^`sJ�"9��#i�E���#�IP`��~tg4�gS�p���QO���7f$m�.��B2�a����Q��f��GA�>We��ɒ�y9��~�����u�xp����Υ䆯��:V듂��4�[��g�s�����^��9�XpG�{r8�?���}�k�ļ�T��[A)LA���{�[�������g���8.�}���	����8?[�a��A�-�_Ԟi����0���p�"Ss�ܷ���~LcNe��-�cM�z[�i�	���ń"u�1�j;N	�N�
���Y��TjCj����V2�>W���`���1��}�V����'%	�&w��;C$�'���]�XK\8�����-�O���;��س��;�M=_�RA_��B���k45�~�݋EO �W[�}�H9-pV6 ��'�f��es壄O�vs��<��� ��_�o��]6���(Q�@]�~��|_R��>74�/9��6)y<T��E����*��r��`�_SoW�́Z�Rq�-"J�p����=� 5��x)�a��%��/�50�m�ꕆ��
�^�X���ޣ��d/y��Ѐ��7:���,i���-JL�E���v}w<N�3�
��~G�u$�@�8�_E}?`&x��o���05���q�[�n6����#�-��1��p��.ؽ�t��:�U�^}G3�_���ǀ]��k$%{i=R#+�}�g��0����ᘺ���b؁��&�`������y�s�y���I��6�(�A�%P =P��w5�(A�7E7"�,�yW���վ^����i�0��J�L�w�����ۆϚ+U�Y떭�܃�g>9��d��B-�{��)/9R�<S����g����_��������6�fd(�P1[3�L~E{�
{���)����W��t�3b$7���S R�$'[g��Q�̩�i��2�����*4w�mr������k#��ɂ��3+��,�����n��.�����E��u����W󃇢��P�Dڎ�z�
��F�l ���"��bޚ���P<3��J�K��:�N�T�G�̚ϵ&��۱P�͋(	����"�3��T��L�}�8!��#�r�
W��Pf3�����PbA�l�e�ȿ��PNqSZ6�������Za�!ט�[����/��I��U�+�������V�TX�rw�>�0ב�x�b`q�;��-6�K�`����b_�'�ձ��N�1������`����ꚍ_WY�՜f6�c�7��)�]f&J�
�;�5�5�~�3���*��/U��y���ϫ��:rF8ٷ���	�W(���*�O����D��>/�8��q �qC�c����CJ�E��� �GrEUT��oXI�sO�Ӡ��Y�_u
�O*f�i}ct��fUY�5BB�嚧��(�;�d;����GR.mq �Q�15�����[~ #a�!��RӞ]l�3�d7��N3�%��%6�/V��hM��+ؚ&�ُJ�.?yz).'[g%za
��4��h���8��nx��_k�<r9"U�]�Z����FZ�yA�p�vз䧄�<<��,)H��<�{U�n�rѰ(�T�Y&�Rk��_ГL�6@�p�\ ���d�_�g�<��L1���NJҪ҃��#��NI{����\Ba���W���%-�,*��:����ZH�(�Z]��g�X���K��i|4ɺ�3B�~w�.��d��Ï�' �م��Z܍�� �����R,�_u)���N�:]#+l&޳ݰ_���Y.&y+����@�G�e�ƈʒ�6���x�la��(��� ���=c����l�6�6i�6�3>+�7�e��YԳ_�3@	5w������\~7
�L��=��w:\gD��Z�E��T��զ�Ci��7����q��r��Q��ҊBlͦޘYa�rf��xdX��DI*���� T�d:qɣr�5���0�~���{�W��I�:����c=Ycf)D���R��c��C�{!�h�A`�6%l�VS�@];X�o�8�R�*F��0S64�|و( _�c��,�]�C;c{���.��j�f���!hES���	H#V�e斊y��`��2�=�'l�DY�%AK��MY���h����/���~Ԧ\VI�L����ٱӊda�!ٍs�P��<N��/4���y@d�D�V���(0��BÅ��+��.��G�I�EII��n�8vl��b�=
.$�uN���8�����7�0��Zj<�H}��u��	4���k�z�u�ȇ�q^�}�UɊreC�cc�g|����R'�tW��1�+Z9��sI��1��,�\S|x�	�rp��a��'j�j���|�Rt���])�\O�-���O߈3D@aכw�j~�\/o�j�ሄ�IyY���k2㹪�OX�4(�ń9p���X������*�
��+g&�b��ۙk��ܢ��-�g�Y?�u��!N�˴��Pgv��p
m�p�Q�ogE���y#l��?��RoZ������˂Ĳ�BQ߂<}O��~�Xo.#ϰG���p���V�2�o�Bϫ��[��S�)�D;K���ID�A�����-n�w�z����Ō�6��1-Q�T�V�Ax��?���&�"�7�Q@W�uq��F�]f��}]P�/��5�V_��*�$�=x���!�����@��*�&m�eO��P�P�ø�u�3���9�VY���S����#N��/+��x��3�ٌ�z�RlWYs8�
�W��ޢXWZX�N������.D�D\G1���̖��<)L*�d�=��u�%]�G{a?@��,kMpt����[�"��[�L�w�:��^�7Pa�y��%=��,^Q��Z9�e��!���;���.xkU$�O�%ӄ�	��o��X�r/���4�x�)�w�稏F��ٵF��^]]�m%�o{d��~�� 2�1�UO��G��}��$�dA�e�4�z�fI��Sm�=�:��H���SG6i�oڡ�p�H���"✑/��_D��c�ƶN˞�k��ª��my˗iC�v(�'�.L���?� ����!|U<�PU)۳�LTe��|N�D�����>%>#E����@}��_ ���0�@[����Uo�p������EW��[�9�#��dd��3$>Br�.��R'sJf'�ɒ��i�b��L77��.B׼�|�4�����l��}Ś1����=�����Y�n�Okϓ����}Ep�`8^�W�t���l�Y��
EHFX���AA�-�r��f+ԉ�/ym0gșz�`R�呡�oٟ��p(v��6�B;�:n�8V�|O)�F�B_���A�i0M'�U�C�.,��1_�v�&�c'���~	�/��g�n��̈́����	<\_푙I�q��4e�%,�q��m�0����ЛoN�m�:��2kF���TN�(G�0B��˭>�W�b�c�^>�̆y���Z�;�-���:���JI�'C�k�xUe]K�tRXG �Gn�u��F{ �!y�9�j����ULu��h�+w7�K��K?|�ӟ���M�'��K�&��{&��L@OY�J^��ײ��R��,#ͼ�o�����&�����;�ˁ�pu������Y���^�<�	AG]L����])� B��]�iX�ϖ���1e�ԃ��^���6Y%_�{�?ujhKI�/��h���5����Q|
KE{[�����=m|M�,(��W������m\�K�U|���z �_�2��Uyj�H` OH3�.퐠�<�<������_���i%��=v� [d�-��/%,䟨��U��%��-vg�4u���/���
Z���B��8Ժ�T�`'��P��� o�'_F� ~, �LJ���|�D���"3%aK��2�"��%�3�?�&#m8P�U(���AF�ƃb���IDa��]�y[�;�%��Ym����m_W�B��1`e�0"���+j��4Qc�>�>�,���[�[���%s�-�x"Q�m��Qhh8q鶻��³4�(#/�@�|���r��0D#z�C��ĉ
!�Xc1�O^9����{�&x�!��V�h��C'�K;7Ө��W5�Y������&�W��f!�t�p��h�ol�I�&�qyT��d6 _����S��z��Ց�3tf�E>]�����s~��l�����W�t!����UI�����!�+��t6��˳K{ԓxV�)�	�^�!�9���5�Z�����I��1S�-)�&��v�#6���$}Y9��-���4?m�M%U+����)�a%^�#�wCʣ͞�7Y!�T��b�j�$>��ї��!�ݰ����%ݑ�8":t���KJr���� [,�Ae]W\Pc	���\�".�>�0����侢-�1����.���`�(bӊG�p�CVn�x�K��#wЈ^��I��\��~Z��\^2N������_����Ȼ�˓��*�X�y�~�FM;l7"��}3�����g�Gurr��ژMy��#�W���j��+��s��B����F��?��ZƐ��91nƤ$���'a`]Y��6%UkI�ۀE�Y��p�O�4W��i`��v��O�NNg��C�'b��9A��H�y�B�������V�u����It3l�z�C��ΐw��,9��GY>MC�\�� 'w!��s]�1����6I���L�F��8���ev[x�AB�gB�L�[������p�&���C/W������(��ua��6�>��i� oX�@o���Y�<v����";xVM��̧��je�7(��xL��m�?9�F�#� ~�S&8g&�8N��7�s���� ��������)��ǃ7�K���k>{�[:�6պz/+�9#/�ل��չ�5�	�"s)��"z;�ej9���C�&���Je�1͝���? &Vnڭ�:��`@������B���K�)�4��]��IV���t���J�]��B��~��?�1�R��Ӯ���]U��Q�Y���w#[۝7�S51���*�g����B;�?,�A�m�G��;�&��4>cpb�o���C��F0�B}t���I�aK	{�����l�ֲ�%MN��ǒ��I��4v�*%�{.��ۚ��(%��z�ɤ���m$3�	Ϣ�y�}��	�L>�0x��Yn\5��Ŋ��%\�& ����d_!�
%����@�6k�TT��	����Ì= ��ׅ�A�е�،
F�e�pcʨP��n�W:(�]S.��s0I!��c0�~A��48�4P8�"hL9�떂Z1o�Z�����vj��8!$��R��8�O�g��D�U?%��TK-��a�im>��C����7�iXPc���_���]�Vh���A7��YG��Xy}[�$3A_��f׻M��M��;�_ �U* �c�~�N���	5���/���v�;���5h���ڙ��x��N����,m�p[��˧>Ù�ɫ�2Lp�_����֨<�O2H��0H|;��gkYۇ�ZJt6G��"�o���9|(g�/�[D������	+�.�/����X��掷1���o_����PL�D�Y����6)G���~<"py��;���r�8�Vp���]{m��rz�, ���D!��	��<� yӶ
&�U�HP��A�A��ɐ\2���M=8E@���g�e�!M�)�Y^3�k�/̅���J%��{o[�݄�Wl�X���_T*���2*����|��ԉ�@GB&-��h�*+�U~�逳@�[V������~׫3������X�
�dY�*3zK6�"�5�<�ĩ�#�0�Kx�
�Z��͒<����C�s�B����Э�iɇ{���C�g�<F��9�L�G3�k1���kDlG��i��%��R�x�T��х�5�ة��@�����f���Bq?г`�U?���ș�X�
B��e̽O~W�m�4*q�p`Q[��MV7���io���?,��n����5I �^jI>���`�
��@�W��f����C~��"��Y�����;�fZ}Y��"g�����c~��H������ �����	E:����̍2;ϧ-�}����o_�����=�p�"�A�{��@��e��|B{�?�R�iɦ�7 .�5VXa�tj��[��N�Ѯ����F�����.�/�4�,?�Qh6e8+܄d�m���}D�����.�����.��/�LԊ7�à��7�NC��K���,f�.��9�W*��@l��]�#Vv��}� Kv1@"���E���j]�f���1�X�~���wĨ�r�o ����'�I�xW�x�~\�'R>�f�%�*s��InQ#���-D۩:�W�h��/��E�Ρ��T�/%f��b'�	1�[�n���~�9ٖߓ��j�Dww��u#c4�P׉p��O�#���b�@>"C�-O��ry��E�;�)��m&�Be��.B�$�d`bKbC��멅�c��T��!Hb��XݨW
��;zM��ΰTS8֔�A�|�A�cy]e�x�,�>�$���5J�i�j�z����zBo�I2z�Qv�U1�4jɡ�<]��[��t{���x��w!z�T���.�@@�w���	�nQ���IGLG��䁽t�J��ҩ	�KxʬKU|A 	K�τ<���^ɜ�=�9�&�U�,ᤜl�SYF��XH���ϼ ���)@��3�9�`��s��O1beǌx�R�7�݅h�ts��M��_A!J�9�ݜԜ}�ݺ���2����~����;���tc�H�a��Q���%��z�������>:o�ph=���ݑ�$������ot) 	�u�6/���X�7%��ǳ�*W#��Q]?�G>z��ix�9�冔���=���ϢXM�� 2oݪ��묢\��s��X��v6��vHU�#F��ش�=,+�JX�,��������̬�߹+Q;Ǯ �]�y�vs����p���<��ֈʪ�ə�Y,,���*�մ�N���r��Z0fDwyghO�
*� �:������d�z�`h�[j�J���L����4	�� �R̝
e�p8'nqo�`O��Lõ�x�Oy����*%�3��,���T�W2�x�:�/ӥ-���2�0z	o��q�I���!��^���j�������dFp{B�﯋�бkL����~�|�V�"L'�ݞ8ahJB��� �H��4�'�2��L2.���y�+ѥ��8.E=,�RyA����Nъ"�[ck6�x��%���VC`!į���I%Y� ��\諳�9ۍ�K��ך��i̧W@���G7�W��C�6-��*n"+�H=i݋�--�v���ߵ�#����¢��I��d�H y�ۑ!�y#����4�	�����?��0�a{dX̅)��ߵ�R�,��!c"�=Pp�4Y)]YG܍ke@3���� ��$����)F8������.��;��/�WƵ{��q~�	^O����;ϭ
kQ��6DT>Q6Y���[-`���<3z̬�Ж���6��R�Gأ���}6<��L�g�n�?_������Ǌ�oٲōޯ8N�p�(P!����A0��<�oV/���qL.[V$
�ΔX��x����07�	��{��F�4ʍ���lFv�Ȅ��>>/+I y�R��玵���/�ji��J!��U�l�s�Z�k��
�e.��R�@�CP�^����4~L�5�3�]3��{ΐ ND�Z�j�0��##�t��pC@S%�\#E�É����I�q&Y�Cm!�7h��&ӎYX�A�=��4����RT���;��P�C��l��s�1���CyA6��ܞp&���2�[�L����AY�E��#�uUVz�r���ԅ�2��ՙ;=Kp<�v8���_Il�Pr��SH��[]9-�c�Y�§��q^��;�$��u �J�ڃ�N�eM�S�|��"��\U��L�t�SƁ�_@}���P�lh��2���P����i�I��p��Hc�ڋ p&���f���W-��D�?1<K^jBK��9�^��� ��8}3bM"��ҕ�u1�=Lʸ����eJ��Z	�o���[���s��0,⣞a@\kpU�����ȵ�i���P5�L���!v�f��}�e��ՀE&���Ӑ9T�
��weؿuąB���J�'<��?3MX	��'n�%sI�ohUY31�!��N�`0���� <�L���&h�u/w�TG��$>J���R��
h%�Л�'d�w���	�S�+s�r���6��GD+~J�Y�:��E�q&1[oôW� ر��&0V���}	zi�{ޑ�!�'Q�Q�}�5�
����J���#2�o/#��VE-$�*�â|=MȦ��	I�0�7ж +��%�i
����@N�N���2wg	�Fnm/�D�[�P~G��bp���]�@]n���g�P�:~�����q��y7E�p��}q<ȅD�i7�Q�͡��/=UdU�,S�> x5�@y+�Z��Ui����ij����I6�:����,A=A�ݽ��+�E�I�3�hԲ7����Pèl��tψ)�h��N�w�PN�_>?��O��lJ��p|��c��ę᭔݂��-6:�� �+��{��B�׊ld^l����1G�G	��Ɨ.��A�H{X��k��<Z:�MV���	��6??5H[���(#�5l�+���i:��Z��$'���c}[������61�I�C��_���N��Aؾ�.%Ӿ$}a"&c�DvK �l�@86~�I��{fj�Q��6�R���'n*Lk� ��@�����O������ʿ�����>��.�z��#�J2�9��H�	輳������U�?s��n��~[]ۘ�Ŏ�N�'��'X�R��/^�s(s�w�[U�[�(kQM���)��ޡ� .�k��'�s�K6�egj,�{���>H�V�DG�ޛ�7(*�$�F�Vp�ݾ�}E�w�>.�j�R�c��֧Kn�i$p�N��(j����(^���y�?���17��^(�?n!y
�!a��>�p}����k����/�u����k^*!��[��/2�S��%�����[Z������B���i�������:c��I>����m��H�Q���},*ۄi� �q�t�7g��7w�[��6�����S7�<(��Â��T"��5���d��-Y;{ܙ�;GMG��y���G���-gC��3Q���G0�PH����ާ��L��*B��X����A�&��p�@�A�;R>��(�K~�Jm�x	���=TTۯ������+ۨ�*~s�wA���pgn� 	;1>�3�MW�\}��!�g�D��ĵmx�>��^4�J?Y7���y����0;��d\ȧw�9��E�,H`����:���8���g��[���܍�/��Ȃ���~�N#s4s�G�j�C�p
H
���ڵ�qc�.b����Ȭ�I�S٤����R�f�d�Y��I*\I&Ԑ>��c�.rP���'�{#���T����h`��3�� �#;�k�ͷ����_�v��D�HF/���6o<��.1�kw`�6%N��JQ�5i}씲�_�ih���`q�+��l���Kf?~�gތ�l0�(W�G'(w��)��e�Y�5���?d�<��/U_�3�����Kᦝ������A
�x}�\t0L�J�i�X��SR��g�(cS��m��y���%��q=Ё��:� ���o��i}��FTP?�F�08�MN��Y��ϩ��H�/�[U����V�]�-�}��@I�W��Q�V��0�p�YF��k*�M��&T��\Fy�����pͨ2��4��}��(0��)��%��\������"Qo�ζQ,����3/&g�g' 4�x,
O�:�[�x:����(��n}:���0j����B�by����I��H3�,��j��OF���*�p����l&�D��,�M�ƑßQ�AMä̩��oi�0Y&��m"ꂧ
h�M��g�r����퓇K�t�0[�4(�>�eB��kK^���[ �n�����\G?�:МR5Nc�V���Ӏo?j@_;+;���6��1C�V�K�@�E��U;a)��c(}��/�D��N�5K��t��i�x��7t3�繧Ⱥ�['j��F����ʼ�f
�_xijz��<��q����)
���j�\?c���Le	Z
��fo[V$lG�)��XG54��A��8���������.-= ��Z�]~���@K5#W���d$ Ԁ����E�[�
�?D����d�n�5r��;��eB�Bw76��P�+^2!s6����XU�L������0M�(�5nYȪ�d3����<⭖���f�&G������[s;��F6���i�p�����͆|P'hS�%���ۿa���r�P�|�@�f����G�J�O��m(�g��%Z�O�K�w��;��r�F]͢铋�V�G;`���`�ga�@B��T��l�	z.�ڊj.�T8d݃����6�+t�圆���LC&�˻�Qh��Z/�4O �� �I�xz���u��PE��&H��O��i/f6^ ��3E@���Y%C��8���DUӵ6'Y�NF�R�`q}]�&��5�>�T�g�! 2��;|�^-
3I#�F�$!ǯ� �[��"�1�
Z��fW���b�7eSʫ����]l���A�78$Y�,��ڮSt��X2o�OrH�E�c yy(=����38X���I�-^:t���د��~}�g��*,�T��7ᄷwG`�
'�0K*���9����}=#�^e�$�@C��Y��?�Z�Yh=4[0�@��K!@�n����xV ��ª5-?�#����g�$�]�G3�&ܵ*���<�
��`�!?�ԛB=#�P�,U�@ڣ˔3|1����-�W ��RQQ�hZ&Ϫ�}�="�K�^˲TҐ`�[}�<֚Q�Q��SmZ�ol��OCu�
'M4��bq|�2v5ۮ��r��Ԧe����@�ϓ_��� �յrM������ ����c�9�1���e7s�o�
�ʚ�_��CK�[i�@9���ba�d��pQ����"���hEw�5Z�P���F��FrK�չ1َO���)�d�~s�c�����K��'!�9�wy��b��|�̟ �(�R�	৕n��P?yB��!Y#�oa}AQ'D���%h�Zb�����PQ��'��bt�}7-�N�����-�I�r�-	Ϋ#��.;mN�g��c��1��.%�4]�P<��a�C[@���TL)H����J/Ʀ�7*,�7= �ї��3���rr�J{�hcvv���2�57*=�����{B{�to���[6����^2�z����C 
*M�ѡ]�#���6�V߂6§�}�ě 3}t(��fx��Z*�ʅE1}�����YvH��q��\qM�7�Z�!˒��9�'C!�-0m$S��_h$�`s)]���>�9I:v)j@��7��ŋG��FQh�N��.#ʠR�������g��`�ʆ(�����D&��^���,-�K[xd���=���
@�jt���Rv!��c���D���"۰�������~_��Y. �Ϯ�+�������]9٬/��I�2҅xV�|v��b����~�0����2��$u�;�^�/��x��F`��S-�#�څ`i�m	5���~�+e�o�#(+�z�-��Z���M��_����ڍ`�@���Y�`Oh1a���Ij��tϯ�u���x������&(k��;��]Yεu����;(�{����ىi_�G�!���L�,���5٭��Q�x�:���	Z�%�І�����!�Q|z����+�uZ?���n��E�-w�	�X�q!�U@a䱊e8̬1�Ou��s�q�Z<�%��ق����6W����z#^Q@�6'�)u7Lhj���G���f��'ֶ"��;,�� �
�ԩ���j��kHI˜�N4㿘O��V�}�}��.��*nb�7��\z�S%:&���.��E�h��(b��b(�識}�E��U�z��^��Z$�@P����~#vh�[�n��Q���ٽ=�Ws�Ȟ��'o�р���i+}��JBy��G�{�G��״�2o�)F �Ib�, ��g�/S1n}ɋ�a;�a�Y �*�\y�}!��W�G2������߾K�@�l����u`��+N�ޖ������W�,0��"�x�ZG����c,�PJ�g|�QH�����u.+�Mʺ+�P7&���)�P;�,z�
����jJY��od9�`g��8C�e/���b�]׵��氕�{���w��_�Z�[�h�x!L��ee�yT5����B�8�)��L�0���
v}ʦ�.�@®�	�4�u;GrY�g��z:\���prj�Hi��5��d����N��P��:ZS�&�a���3�V=n�[�>l`ቕ�FpF;p�&�����M���h�Es��/�:<�Đ�@��db��|1�c�K���pѳ�f��~���F��������.g���?(?}�o�����g�k�ۡy�C2�f�Z��Wо����\5Ƥ��Fh�����W�ߋ�J���&�͋^�eA���׈��>�]�0�袥�E{m����B:,�����\C���gT��!�R�u�����-}�L����;E�A���Z�D�~J~�^ju�Jc:C�'�meO$8^����|1m1aa�����zI�1�����	��V�̱dxz�3��8ו$x�Ƀ���j��2L�����\�:m+���_cj�\�����՝�yC���^���S�]\�������t�D��m�;�"#�Z�.� R$�9�iCN�H2}�ɍ�T���Jf�y?��v��l�LR������2��ӨN�
�7a0,J�[�5�`*yf��
��!(�i��R[��]���y�ݏ"���wI��,U�y�����tl����j����
S����+1㨉���<_P���Vq��_N�� &�5�̏>)(��v�OL������D��2�U��?��j\��F.D�t���ϊ�>����pK�"q���S��1����j2l�ZK�B�Mr" >���Bk�fuq�u�a��g0bZ  ��7B-��\V�>#ҟȭܾ4�wR{�rd�������Y,H1�]hS�6�@�:�]Oa����	�јn��֮L�'�� m��8��W��@h{?����0����6��[�Cg�[���\%r+��Xl����*=���-I3��?Q(N�cn�(��n.�ٵ�u0�l�>��[T�"�v�����
����!x��td�v�iz�-�&�d~��k�f6����̳��Ўp�_�i����8 �w�Z��9ć���K�2["?��A��}^OS
M]ڵ��/��U����Ot�WI� {1M(!_ H醞z��H��F�7WW��|���!��N��m(.���A��\�|�ȣ�()�r�.8�:��O�d�[���oڻ33A+ҀaZ}_C�6P��Ǟ�r���"?��#�uӺ��W��R֕(����9�'��v��':d��\?W�{�Ze�d
��ߖ�q:���)� �����=ܕ��@ѳ;+�����T��U�lk*���E`�g`w�'rFŚZ�!H$���E�E1��$x�U���Q��L=6�29�`�4�:L�A�,U{������$��'mutx�6��A@&#`h��>ns#,J�wX�I��dê��bHّy�΋�,��ǝ*��go���v���w5P1�MÆ��9�G'��ݮ}�*�̛�!.���il�"6ޗ�ٌzn�k�=���t���_�c��f�	f�����;���%�<�ygKg\��wՉE�Y[ ��ý�V��<��$Rd�����?�2)�i������a�ϰ�����G������#��'��p�S�1t�	ABch�gh��Ȱ���;BبT@����mn��ցAZ��������h��k&^�5/�f�Aٺ]��HO��6�����jx�:�Q�<Nf�����XC�_�҉&_��^d.?�z]�3:�f�x*�`�C��6������K|��OdH�kN�;G7�Rs����H(~�.�)( ��rg���i�r��𿿅��ݢ!ZPa�7 |�%a?��4!���ܤb*�?>�6�b �U��(<��]ٍS'���L}��#"�dmq�;�k�1~X ��u����}��߁��eơ����������N�dȺT���W���)6Nĳл>
UI*��,���\v���5Ճģ4��[p�"@�L������@����U0׻1�7�mq���0mj+*���G�uJg�4�ٵN�0���ey��9-����Y�ک��Ct'Ԭ7����1kL�2����gKJT��G3u�y�H*��:�A b���8�S.�FQIt�vH����{	�{O���� 1��K�ݥ>4U��R#A�(+*µA|p�[�Y�l���ﯻ�b��!�rE��8��5"lWjrp���,��4��V�7B$n��d~<VE/�x�-�&�;��!�2^B���K��Xմ��!���P����+:*�j�e��B>߅ڳ��J��SJi�F����A�Bsn�0�K1
�`��2-����1��l�E�խ?���D %�xA$�(HV%���Ne&nvm�k)oƭw|��6��粙9b�U�I��3�.�4���l'��A����|�8��J�m�?��J9a�B�p}�R
W��f�D��m(�:R��[�vT��|����
��|v.�!g��j_�r��sw��g�&����:�=��d0��כ<ڧ�?�;@�P�����UT�^
]��l�ߦ��8�wu�Z��
H��c�m�-0wl��&[�o�7�� ��Z��Z�2�7ɍ��X9h���?�;%��"$i�ٓ�D��3E�ٿz�W�l��o�S�ۯ�?��X\���1p��IM�JLT��l��?�4i�b	��cT��G��z�T�"�N%�4�[��g<{�&�_�sC��;����!͛e�"w�cޛ0i�81���U��s�"yT$�T������6B�2��X!�q�a������(c����Cɱ'^����'����$YtT�	%əйV��Ǣd����յ�Ʀn��K�9��_ib�Eh$F[���(�����4=��0�S��]���{�����V(�����i�����ܩ��D!6ڒ4��5�Jz�؟/J���it���c\|9��{�����0Շ\x�~�o���#cl�6:�O����s�zB8~���s�6^��� ���po�;eʰ�m��3�*U��.^Ϳ�$�GW���G��!@;Db�����ԇ&~�R��fT#z�F� �C4c�|g�N��c/W�W��v�'�I��ek^���煻��J
��9�ly������kM�]%jE���`�A��>��L�x�7,���P\���������W���	E�:���I�?fY��:�j����0��]7SGo|vӏ�o��|-�k=�?t͙��W&6T{|nܓ�A!x������$ߧEb��ڡG-�E���Ǫ�&��y��^��D����z�����N����[��E�ޔ��8�Ͷ��I�+f��O*U>/M�ל����'؜�>eL�2�V��0=]K��F�E���:���� 7�Q+,�������'We�%#Ѹɖ�U,�B���J��0�*l$��|�F����#�8��t@�?�,ۤ_�AWݠۢ$�x^:���������ӕ	kF`2�h�S����s�5K��G�9١�,���=�#�\�CE!��y����J��ֵ�f�4����^�aC��C������0μ&��_����v��BiD��ր����لr5m����ьS,�t��he����ja�X�y�Hz�:����x	�X�J%�.r^��f�$"��t}Ќ�	Ρ����kH��I�����4ש�Td@2l�k���ʆ{��q^�s����=6�&x�� [�]"|�#.�����������ME�R]��=���q���?y8\�@���e��K�(��-�ͦ��!yx�V��=�i֏t����<�X��k����iK�'ۃo�Hr��~,��B7��=A;P]����(s|'޾�o{�퉑9�=80
�B����-KB�����.(
��h7U�Z�x����T^���g�3�y�9f�>���0 [���!*���f���`��I��Z����~0i��Jq�E%��H(�5Ly�
�4m���ur9>��E��#��ܫ��ᰌ�#mmp�% 28F�v�=UUJ#@�Q����el�op�m%�~xp4?��4�`p`�tt��P������D/?ݝ7���ti��wN�]v�pe��3Q���R߰fh@r�RQ�2J[H�7�{�f����=�(��o��@�r�)7��[܏�8:1g�Z�NQ���&��ғ�JrplX�V��n7�)���i�z:�Jk�c}�o=�b2.Z��3Rf�X���M�����2�)���4(�)�����D�Z�㍤ n�{�;�L�i�[�� ���F�)$t��2q�!����X�m�v �޾)�WU�9���g��>#�ȿ� �N\fܦ���K�Ne;v���L�tK�a�����9�D~������6u�xi�j���
�:>?�f�R�^?���J������H��� 	�`���#nr!t��JG��6no�޵�[�(�2�%���4X~t6:���M}&k.�y���� L�H2T��"�if����9�I��\�f��˘�4Z0L{[�X�%�D�������������"0�O���͊��_kd�׀�֫��8h6ǎ���J�
 �+�8>*Q���=@$vB�xf�6=0p�=��T���,Nπ��o��9Nf@ӌ�Ʋ�d���r��+��=N |`�z]F���mP��n+�z���Ηs�A:yػfL��ҷ�|u?�p�9Lܭ����ث�r	|�(쏀˂	�{˲P��)+�f��Z�2��=��>q���54���g���p��N�@��	���NQ�X.��l1\A�8�?>u�$,^�^3Hqiw�D5x��k���p�X�t~҇�6+]~�q�xxx�w��1ӫT}m��P�1hf&'�Il�q�/�΄�����C�u�,t�dw�ޢ���DxR`Y��:�7SR�O��Yi�'�R{��"�r�@A�Ӆ=; �5e���sLS8�}7u'ʃ��|0�^ ���.y���#F�a
	>�M���v�e��N�t*���z`��F���2-�\�f�f�� �����*o�'���҂��Y^o)�l@��	�v< ���i>�EE�ҫs�܂�����d&P��c���B��\��Y�䆼���b+Ol��D�_F�6�-�m�B��Ŧ$� n�3��J���&=S�
���r�OJ�S�}��L.%hs�����C��ꄽ��_��ÝLM����ҽ��.�;�$��-;^�H�^Q�pn�пgb�FXq)��F�c�J;��I&UĵDM�p*�2�+`�@��_����^
��r/mW>��?g���i�zWX�82s9�W����ao����)��ޓ@����+S�V��,(�{褵�W_~]����x�{���� ���H��Xc(-�u�<ƃa�h��pL�J�,a�`z:�'	����dn3��&j*Z�v������m���h�-	1���2eng!�M�u��*�aI�-&��,J@�����"�l�aӔ$�$壁9��>c�ɕ鐫�Z�{�%����}���Ѿj�NCXA>:,���_�,)xG:���iv;l۝i(�#�s��G��3�G4�/Tz�W�X<od4Q�# ���xrMw�m2�T$�����<�r�Z��n������O?�H�e�_5)�з�G����#��T_d4��(U`5�Qŗ�_�C"�-L`15�c���`�{`�ȑ���3qR�^�� ��0��G�BiepUS��_��υ������句������J/���슸/�����D�C��[(�L�1���>�$�����!\��ߨ��
4\�A��qM秢U.y�-])y�oҼpx�"��B��HC�{^,<��2Ѵ�/{y7?*Q��F�'�/7��t}�ysk",/��gd[$H�6����d����&d=I�@��}��� d
Z��J!�?鉛TK������2d�]��'dPg��r4u���4N�dX���s�j��%�ÂC@��|n��0�KM��'�l��[D��A(�R���B	��uM�$��zy�>݁V�+����9�O\�[Ի3. �רr5��&r\Ȕ0^��/������EMZ��V���z����e�z+z��T�ݤ�J��C+���q@JK��U�Jg~ēb��ܘ��!�m���٣j�6�m;�@w[���|m1D���.GTOC<k��@\�U���Ky�Ə1e�-���43nR�FpO���3~gh ��m74F .f�`ٸvƪ��B� ��^1�G&ǟ���;��F���YB5�F�U���ra߮N�o�;*��/����Kέ�m�qK폏ࢳ�bOiM���?��-6z\�� �U9�F̏����oZ)Ӈ��,m�8驋>�b���~� ��5z0@��-���`�0t.X0��*�Ӌ�$'ۖ��i�0,�s�]�����@)C3���/���[w��Pǰ5x�j�ŏ������C	�*$HJeT�A�y%s��.�-N;��?��	�;��(���Cs㓠 j3�J� �Ɋ����G�m�&$3��\���ap�Z@��Fe��+J�Y�M���h{�5�^Z�Ao㇚��F�ϔ/�fk��E=�uS���N�&�2B`A�OI6 +}�tH���a��������	i�	[+D�z��n=�KI�ƞ=�%��ھ�5ҿ�Qmn�P=��ůp�x'�+Iq+`~V����ÏR�V~���]�S�LD3E�t�%
/����<�b���ֶ�C3�����&�pc�1$vA�$3���ve)ҋp�Es��»#J���O�](���	[.�{Pب�}b�Y��W`�N�%�W�ڛI�.���\}���?���Vy2��b��@	���"���}����.�}�Ʋ�B
J�VU��GA�y��NmM���{L/��Ǵk��b,����hܦ�ϒL-�^@�I��|b�S\,H��tGߩ�"桬..a�m���K�F�M�r�z��<A��@:]�GL�rh�3G���7[o�x��
J5�E�{(�����f��N�c���{�[�b�Ƕ�O�>�45ħ���k���߾C��D��w,]�`[��Eo���Ź)?�k�󃋯�^���b������{����vF�U���q��.O�ko�Q��5�C����=�C�,xr�����k��vU=�S3/ۦj�5(�J�c������q��"f��ԁPY�,˰7�m _NN��v#�§z"sY�i9��Gw]#c�J��/�FǢ(�����?E`��n�&w��[=�����,�*S�!��q������Upls�4E��.�s���Ee2�(�9@�c��C%��X��F��#�jJ-�AֲH����tȬ�s�������B��o��J��BS�'y�fM�!�2�[�+��W�j$�J�g%:����z��C"�"�%:�1�2�p�瑌�a���v��#��<X(�q���m@ ӾX��⥵�/|��h���������i��^���ߡ`Oܚ��x�&�&���>3�),�hA�Ǫq�5�"�,9�5@E���\�s���/��a0��f���'�<��~c�07Hnu��6�%B��ޚ�/�x�p�֬��e��̩KK~o�U�9�8_ ���f���O൷4�|��j�z<�U�K��Muj��@���XŖ%u�d��H �B��0��H@*y�/�9�`�gtl����]���f�}{K<V��I��X��S�2�����"m���C��.��+�]N�'@Qy�$9���o���P���p�������0[�Ja�L�����C)�[���B�7�f�my@\K�4��݅l�
�Z�%�`�RE�"v;�=��npTt3SWz�-���jP��ז�w�`��8̹vi��	��HT�E3Qv���XSM=�n�*:uE N�.��T&h����{��NX�#��K+���G1���J���v����������3]w��O�LՑH��)�T�.n�C����ˁYt���}^V���K�<��Wn�({�0c�*��7G��o �s�jc`ga���^-���o�PkW{�%��m�;]��]���nx�+0���=teH�:5m[�9�bl�l��T��.��28�=7�]Z�	z��9L��FSn!~��JK[��`���3#�"��e�=y�k�'�ܽ��_�:,�����H4�G\���jX�ԇPtZ=g۱�xz� *���u'H7e���(�`rȨ�K�:v�� �族�\ם*���ɪ�����������.�"�q�u� \����4��i�,k�A(��3���ׇ��;#��)�7���p��m=���Rå����&��36�=�ԃ�2oj����-�;0G���D�
pe��#9��%����1��Ĺ%7~�Q����텫{R�J:t)^w���z�/�(��W����۔nq|HR	��ۘN{��ƭ �:D�֙]�
�L��ȿ����S��~���^�����Q����侲U�������[�'t+*v�oJ_�Yl�X��M��	��AE�qe��/�F��Z�`l��XK�90��#���:bS�;�ed�H��r�O��u"*O�;�nٯR��T2E������&����j�9�+L�� r��&Y�H��{�N�����3���ܣu��'�#���>RϿ�/Vq :vA�^�'���_9�hh�f������8_q˫��L���aw�d���Y��tq>C,h��zQ��&K�7����=��ã@�ϥ�u�Q>�B���L2}�J�(��ě�E��p�����)ET�������=ܕ|2m��0㔕͠�k�z�Z`l_���A�J`u��K��Y��,W��dz�E;�T���*������~��o�	;^��)�K#Z�!o }}�<Q8`d��sZȘ��j�)�d	&;��~���/Q��1����&�}X�D�k���ƀ�Yj=�I���s.����	2<�O`�.��ꌛ�{|=r��;,�gg{8�����l���hF�)�|�-R�۽BHw�6v�ͽ�Ҷ-�8��%ܪۺ��hݡIuW��X@%5���<����n\	�:O�.+�j�QB��}ц+�����u{D��e\Ȩh9�;�������y뭱�t��L�����{ ���-�=�I�9��.D����I��8����!,�G�M��{I��W��p��)�DdZa���pNL�e��QT$^�#��.񠎆-��\u:|�~���������b�1�Y%n����;O�s_�Y�q�I��x�7tPa^SE3������a���u!i�(e�䔥�-f��"��0j�� �,��,ϮX��p"ZVG���=4��C��t��6����P��
|V�P6�IX4��bo���-����ݤ�f���|�����'AA�aP�0� ���:i���bi��J���ȕ��(L�M���XHn��B���H��n�X���R�E%̪Dؼ܇0ʑ'�j2���%�N#9��c�����X�ߓ��PI�C^�J::U�����IP[m��O��������2
�A���zv���R �H��t6'���z�����-�s�z���r�O�C$M��u���HW�h��IȒg�����������D���ޠ�����)���a�	���5D�N�w9��jj�~m��<X+��eyCe{rT��M�7w�����Q�3�0�y��X]�䣳'(�'nVP6|�K(�+�Z��+�d�M�"�����E����Ǥk�J3V�pW��� jo\�D�0���{M�k
�l�]]����~H�t�vJ�(���k���?��b�.v}g�Q���� ���3���go�2�E�-��"�T�k!Zc�jYk�;w����;~o8I�n\�Of�ξ�NV�rg��$�qSL��Ok��I��2P�%�yb���!�D���1�v���+��<@�З���!)yS���,Kz"�/+T��g��z�ýC����{S3�P�d� ���LA	e�5m�8�2����T��{��l}���Ё6n�c�/$��H�j����P�!+��ex���$U���e�bJ���Ⱦ��~B 84���6%Q�J �&�GUU�l�l���y���@(�R�n�`�Dr�&8t��B��6�˸���e���-b=={����M�ʛnՕM�Ed�%�ubTI�=��Dz$��>��ܩ�d�|
-��Ѥ�#�s��L[R�<�ř��B �&=�>��+Zi���yQ
��"��b��ho�MiSbHK)�]�0���d+϶����)Ta�>�{X��i{Ȭ�fЄ��b��A�"B!�~�-�v�;9.�w�|��k�R���'ں�����&�2$[�Fv��@4�VΡ�ce�|���86����+R���������q�^>�'���Đ'����s�q�T��P2�&B���V+��df����l������&��g��j>�+�=�;�!^�1�,�5�^l�uM��%^�d�^��J働@�E`(IH�����B�h�hmwy8ǰX���d��&_$��[�?��.��
��2�{��豼���KF�c�aB!������K�z��̻��ܙ�\�N`���	p!��3����)�1f窌[ֿ�{�?�^�Xm�;{���r�${�!w�����X9���,TgDm,:H��<�k�"�{�Βe�����jxc��1�kc������%N���䮑l^{X�ȫ*�r���"՚�m�Ð:[��(H[���pL��=��Z�}�g�`0�p>�o�N �����֬n���D���bԵ��}�׬�H}��b��u���W�ŊrLXBV�$���<��O���� è�*��9�Ǜ&�1A/#E�o��9񳉴���x�eê��f�/ϻ�>��>sf��y��ox"ES0�uU"O�S�;�n�C�>k��U�x���7�_��R������S��1ĭ�5h�����"��ǘ��+(��O�O�5s��*��~��Њ�Uz����0X��X鴷_~��?��G'{3����(�����i{W�I��%X%wh�Ɗ4��(���<�JO����݀�-�*r`&�W��"5;��*���L2Q0{n�ŏ,��a�/�^�>�]�㏴�E!�A�n������X}�0�=�F��)��^n2��8����ZX������k���KLJn�e�"�jz9@�IR��CG��˂_}m���i\��I��Rk2�x�fn[J懀>c�JV���q#S]"y�1l�3����W�{7���䤨�S�,m��� �����ء��o��ǲ�1ó6CL:����5�7��t�ӕ�%&�҅�������N�	w�>D=����������!U^g��SB~��o-T�~k�j�v��
p�wm��̙�3E�<�g�~�i�	�Ic�k!W��7X�D���ފB�W���Q�=u��J�#p&9�!\�ԹQ�Dɨ���1�ͨ��KԞ����G�=�l�@LIA�3��k�kt9�
q�*�N�[���
}�)��n|m�t�t�-���(��~�����M�'���P��'�D�D�x�C�܍wE����J�8��L̲��2&�c�Nc�y�wV�oA�#�����X�Rs��;�����NQ�I�Zw����x4��Z>�J�-,$H}@�X��nt۠��|o�N*���(ћr���B����q��c�(�{�2n��&�������Ǭ�l�lR�oj�S�P��<��m���fz�џ�2��Ȭ�c된�$&(��8\�^�3���t��"cP*M�����G0�:�]������uև_ds$#��2�����-���m��v9����8��2�Zjy�{���$�l~�4�U1@8�_���|���[�H��~Q��K��n�I��g0�]���;��:l���[�B�}=�o����##G�&��QU�ӎ�i�`@�ӎ36�Έ� ���Q~-��R���{���~p>_��+�ˢ��>EZ8���N��u�,���qd�`Y���`G%
'P#���1��*8�X&�`�j�R�k����޼#��xBX)�%�O��ȏj�6��fUm�N��1�{8񊸬1@7C�X)��3��������X��ꦮ��EE^�Y�j���b��}�QeJ���B��/�/��sN�����b��ILA<����)I��֭�b� ]�6�q�����8�S����u~lBO���2��U�g�� Y�:��n�/[�YH�B�w�C"I�^�%,�|��πn�Z���#�HX)�N�G�a��bZ��a^𥷟Mq��q-H����cr!�YmJh�V|>�V!:�u�Pz�_���V��0`��LR�[k�H*�����W99�kCBn��$�������v�jJ��%xy��Ԡ��#�s�<��@��PX�3-~���7A�Q�Rx�,sI�	;E��)����&s\i�aXa*�D,6�����7M���F��E�P[;�yCV C��lg��hb�>Q�)��:�i��U1���V<#v�x+e2��%(R4(��r� ��	�F�O 	I_�e|1��d$��'3�(ra.!�a�]�%�7�N�t�I�5�3�Jr�'��*ڂB���{��yd���E�ׅ$�,u��ҥ��n�>Rf����=���-�5���Ul�}�i�|r-��A��s���V��[o:CFR;G�(���L}�?}����I�0E|ņEW�5j|hs7}��7Y�J[b�Է���JHi��iϊ��dp�E��(Y�}(������?�"�g�~�U��������WU����\�]5H].��U���"
��d'���8�K��r��U!���3űʪ�D�e?@ٳ^f�e�Z�Yt�.���2\�̅Ւ��>mV��!�m�iƀ/��gA�YԵ?< Jf.xUl�=M�������6M~�M�d��������=v,cIQ5
�nĦ��~M�2T�V*��n�W��()�����`y*6<�����wZh���y�	��Ġ�/�kT��1׏�׉Y�㯐�o�o�ί��*�`zR�R89p�#5S\�e;4�23�E�f�&�.�������L����F��.:f���5���0(0�@�����$��Iu��x���`ϐ2���<��!�~S+$�k!	Nf����O�[��*j^"H^f@�b��;f���T�n��UDY4(E�l�
�����EHD��'{4�'��_0�T�]ݒϣX���N�^8��e�7g��#���-�1t��q/�d�V�����:|���H������r�{�A�d�I�ϱ�9>�dq�#��"��"~9c�I�����s���A��v�8P�/!۫��m�+�+ �<n��Ľ��hN�?7D ���x� }�Z2�W���ӏ�/��G��x�/�A�4���јu�h�ȯ�2�g�/7�����h	i�t�V	+\���K�P���{IT`�}��y[�1x!C��}��⸜��Y+k/Z<��
��Vq ����l�-^.C�Y��׌4� ��,�I�P���d !Z�ʺ��l�Q�+�6+���u��.lEk?N���W"��L�.�J������'��=6�>�_;��'e���P�M��Q�n�Q��YD�}���28"ޯ�x>6H����IWp+���N ��G�]z�/�;~+Pد?�~��p����oނy��=��fǼBf'�^͌��p�Y��a~��zS�Uy<�7�T��^7�@�^[:C��q�++��	����67���F7��l�_�&i�d5�&�3S�\uc��Pe!���S���<%���I�C���ra��Ao�����m��(P�[�'#�&�2�.P��.ǫQ��8i5��C(p8*f��)Wi��+�*o���6CЩ����K��S$�(�3���~|r�~��,��S\Ճ�.
ȇ������	f����iwd?��!D���{�b�Ѕr0.�L��7Ģ���h]��I�9O�^;:��w!A1K��-���t��KH��G8P)A6�k��3�	��{�4鯬P�keq�_�;��.#9D*-Ԝ�NԤV�3 �:ȋL'�!H�K.�Ƀ���iߊ@"�<�x����]�������e���Զ������v���Y�,=}:e����|�h�'���u�%�����#]�J��L��,ju�n�d�2F���#��.�IS2�Y�ZWKt�D��M?ҡ:��*L���B�]��3�H��8~��h�B�8s2��Ʉ����F�Z �킭6u�i�i`��ԍA��R��1P�������Bqs3kV�#
�a{�OiW��&3 P��F�@��.����d'٤�8.i�Â��ӆ����{V"�Ռ�:��ɬr/�/8kY���-zu[�|.�����O0Dnc-l� X��w��Y�לm{R`g l�;WC�P�BN_�ph��$jM���Mʸbb����gc��x��}�|z�<�H�� A����[���4C�N�w��3n�_&�dx�������AUA�����a�&���i��,�8G_Cڻ ����c�+H��>��h��e$��膱�#���JM@�&��2Ft��R��ݧ�N�2	M�	��h��W�CY��g�!_�.�0ʘ��F�Fd���ฑc�ʱV�p�[lѻ��u���C��b�jh��X�	MPh�֨��iC�fI���9��W�22Zڏ��4TkF�Y!a�d��)�� j��%�1�Y���8R̹'g��m$�����ul�%�x��hwh#�ɫ�Y���*u����D����!���h;��v;��a/Q�zزJ���86�=�+�U�5ĩIz��o���A�m���<¼��[jd˱�V�-��K���!��W[��^�r������9�WGi[L�	���
>bd��kb�����B��N�n��MG�}U�ܓD#��������n�3�#d3CC��h"g}��'�)�)�����z�o�K��6C�F��H�[�� j�)��t����$RmfWR�����o�Ý���<��&F�λ����n�N�6}�lh��H�}��!
���xcX%#ں��h�5�׈I��=-ϯ�c�q�=�:�/F�S=�cA��L�-5n���1�8�e��H#�R,�$挶�u��L4�Ӭ�w��5l�i��G��� �i�@R~������N�i�1��)6��BXN��kգ�s�Y�MY�e�լ��@�<��h�q���H\�N`b;�ɒ� 烱�ؼ2�+s	 �1�I��ÿ�d8!�!?��2�$Z�v�gJR�ԛ�A�6���l�#ե6��v�iQ��ˣ����_Z��M[�}���z^����߽+r��|��S)������P���ג�6�*��r��<�n�.�ϰ�"��ŦG|d����4c��]�dU�Lj��8���,/vq���VB�����4jYf�#馹�; ����"]�+ o�ͷD�1T<*(�<{���_ߞ��)!Ռ����?�gf�(�im����D���U�&�|n�٧�	����1Ďy��������d6��.��͘06��Ӻ���5+���p�~���K�2b�x�6Ay`-�2GYS��vn�)�w��ύ�(��֓����<�}8�1��E�|['5�/4 �����j�n������$�f��Eǲr0�dM�;�]u������'�Up�n��JÞ��}/�y&P�>���7���WO_N��%�!u$^i��}���%?Gm�gd��5�S�P�՘��p�L�>6�,O����(���t�7���W�`ޚɯO�P�� �]q)Q�Y�òh�[������m!��|�$�lw�*z�ǩU�c��zM�~{��0���J�́�Pm������ߞt@.P(z~NtQN�'�H�������Wۍ&�J��{	�:�~�7�A��:C�g��YF�N����y��+]Z�<�讖�1��u򅆗�V�ֻ�v$Z7�JΖ��䡊>��Ї[��QJ�7t��#G.�}�߅E�A�9���(T��(�^���$�y�������]�C�q���O/��*���-f��[�,� `�;?�"7�#���5��T|��oN���O�y����=b����sпOV�thb W��]TT��alҒՈ��[#��vF��Y��p)z%{�wcP�vU�#{J�7��aҀ(\�2-��>M��-Y�۰��LY��'!���:�p���d�ֲ��BmgE��G:R	��)|S���D/n��c]����5��e#� Qir�%���v-,c"8cK�ԍ��-�9��Vh4���'m�����w3M����3� :\�_��ؙ%�dN�9�s�MA�KDg��N�ڑ8�l��yf�\�Ei�&���5�sL��-"�sǜ�EnU�Rl���5� 1|�#�D�%�4tB���4�^�H��Ɲ���WwB�pu{X+� {��1���F���B ��������"�H5z��E(�{W������E�F��`����̅G^啪�a���e5=T��|Ƭ��m���;l�*�J���d��Z�~&��!�1#�D��BW�� ̒�?M�I�>������*C=�!��Aނ){N���K��}��^�LZiT�U߫�͵�=�dV��P��idS}�r3(6H�J����<1�mH��i����b�m�_)�x�*nj��1��x�6H�68ʈ�7q	��O���P_H�A^���&>��[.e�f0�}��⹍���Q��k�j���T�m�����V�ye�a���t[�t��`Ӎ���c��i�=/+���U�%����@5�@ jT��c	D�Yz���0���H�;�)��;��/Ơ
O�����X�# G+���'5	��{Qu¬;��-�5����F��!������h����g�y/4���h޴��@�R`@�RT���1C�;�J��w0�/�m�����'r(Ê�@���c�H~b�J6��}��X�WP�h�ퟛ���i<�C�Aw�r��ռa+�*�[������H���������jMdV,)��J�g6c�*��Ѡ�4��H�}ek���m&ͧ�X`�ͮR pG;���$�~���?�?S�`����	�>l��@,1TŨ�}�></�px����ց}�ޖC�i��Ao��f���/�(曌��3��Iy�*�I�r�yCYx&ǰuvUuP�զ�<D���n��o> �C(ä&x�8�ؔ�n�� ���r��h?��.P�/�և1M���?z�8%�m�muFb��4Q�$`�mS��0����r�"��5lu%^A�nf:L�;�3cF�7������J�>΄ݨI9
@@����oz�E���.�N6���*E0m}�6j&�+�����74%]����έ<ҧ���Y�1�?-`y3S�3�i��A%�{~�)x�>:�"��x���_�ԕ97�0D���|�$Jg��7g��:��u�{��R�����P�p���|�K_�.G���;����,�����r�����&��Qb���[����q�c��h�& |r��Jљ{ܢ񺒵�55	(H�F���8gK��z�&#y�-�BS�O{��`��D�p%81��Z��~	�Z�P��!o��@��ɋ�(�:�D3��!-����*�Q�!g�>�-X�;I3a�w�T(�^LԴ�腨���f�c\:�b�5�zP�2	���b}7��+!]�#m˨m���]&*�j9^�'��������b��H��8t�T�i�
3:ό�ߍD=̼3_�rG�L�ůRq��a�`���N)q�#h��S�9�7�}�G����H�����,Yx�����ܤ$�2����P���:�W{ssis�(o��gzb��=�pwv'�2z����ۄ�,�3.��{B�|��۹3���-�{(L�������|��lj̇@�gr��M�����������wIv��� ������\�;��1dH�`ch�'2�!+H:�w�W!������}L�".����>��מ��;,a��6���.�Q�tG�G�+f��'���D!�	$`�>H�,e�y[j�t��G���(��Ľ�cRz���7��5�jM�^v����X�
	�g�=x��i��~���ߡ�x�S<�̙u��8C�p��J�C[3��!ͨpS��7����~�Zdgy+
�D]Bm�C����C�+o�+@T�F�I�}$�W���W�D�T�&�K%ԣ���x�~q�\���CSV�J|��134J�{�C<�0�\��[2�1���^KP��eX��Ð����3�,P/S��Ki1U�N�lj����TQ��g�}qɕ"n�R^W���W���50z�%v`���̜��pG�'q�e�<�̉�k���_4R�cU��W���Ŝ�T* M|�RN{�c�%��%��,3~�A�s��bz>�ޞ~������o�u㽰 d���7}�Au��wܡ)*�Ç�YrǱ1��/����Ft΋V���@<L�o�*?���i�Y9��� \�N5	4�a���q!�גJ�˺�>tX��gf�͒�,�eֈ��7�~/��7�.�B��1'��1��<��" Y�m.X�K0��K��A(&�ԫN>��x�$� �p~L�� ���-�e���41x�ɾ��l/~r���	-H��O�m��1v�f�ܝ3���pkc�X�c
NEU2i ��AMrl��Gc�Ghf�|�6hcu�na���I!��������]G���`��j7[<(u�yǃ���6�O�:��r긊�Fݚ�T�H�Hߢo���I<~U�s�:�������ou-K2�d֤Q�X���,r�՝)���33���R��*H.>�ʝt�-j4z��ܺ������hp��p�l���4p��"x��/������A�4��V�ͽ]ɯ�ͥ�
�2yjR��	�b�{Y���f����)���� ��0���h����8�T���JP\��g��i���{R��T�.|�
J�A�Y��&ؐ5��D)�m�A/�BK�j��M꫖�IO6����^C�>s�҇<HuO�������p���s���݂�Z��|^����Lx6�z�>�:$%�r�~�v3�4�O)��yP����n*�&�E�Xf�%B�����b'm���6��|��B�\��H\z�����v{�~�0?41܂���#_�u��>o*F(7��@��I�CR_X<7I��ߺ�������6_
%~��;����e����{�C�RzO��*�"�nyI��U�s�^dpvH��2�)���ocڅ؉��#~�z���u~���i�t�M��g�N�����Fqѕ�x.�®F�+�|�ǔ y	����v��I�����ە�BW��b	Ī0_�z�H8��*��
FQc����54*$��v8* ou��-
��&����2K��z��愹�O�gc��-d(N:(��s�=��r.��-�o���jW�.�����]�p�[V�`�nx��H��^��`/�h���C�?@�p�;n����Kt[�┋�i�G�'�$�y��Tu�8��{���7�"��Z��Ag�m��3?��N��̛���(3�,��v�O$h��	e���T���ܐڏ9�%���{���z����2�}0,�y6{�R(�F�%`}+֯Χ���\q�<2v t�x�&���>9���5)�'���c 9�o�|�Z�5�A�O���@}8��B�Oa2͉+-x��(��iq��'�H�}�>���au��*Hb������I|���ƌ�r�IWj���Ad����|�SH�=m<FEz~齉�̡�G=���-;*�h�>��i��˜L_�T�X �͵����I�����|���r8[3��I�?f<�ϛUX�vP����ј����s,A$;�M �nw���Z6�j������\GW���?#Q,���]� �2���c����ᒂ����%~r�Nd�a!���G�%��1�yӖ��x�Χ�g�� ��H����b��u|J�v��A	����Em����/�o���eƐ\������\	��6�U5\��k��52
]�Y����1�H�
vOw-O��nC�ƭNX81�j�)���=6��U>�|\�s<\��[������Cj"MQcW
�Y�bCG�,w���wy�2�mϯ�bgM��ۛ�U^R|���)�t׫�΍6����	僀��I���3l$�οn��9yţ�n�Hd��D��g�`K�.��-&�m��x��<S� ;0��E�	�p���AᏥ�T� ���`qO_F�9D�xY6Hѹ���KD�e�}��{��-i��	�ۈ-5��;�1�!\���H�#�a��0ŋ��o���8&Z ��N�\�����~av�y�_f���ls���rIL���b�H�J���v��0	E5g���x��<;l,�n9�w-�x dG!�]�ʅ�����t>�Z� �ʋЦ��S�/��Xex�2�� ���`��|�SYHK�t�*�U|U�Lz{�g ����zUw�2�KLɤ/�䫟���iT���W/}tE|�E��gCh|�l؍������f���:�ܔ���6�+���lfA[6*�+����T����,�TPUG���)$��\>t�>~r����U�j���ԷP�i�x��k�Dj�Z���C������0Ô�3��$�,�l�ם����v��:������ ��$�kMl��Aψ��
ڥ����Z�?��~V�3U�K��oZ:tW�r��������XPU&-պ;�+����[��vt�A��$O Տ���>{� .�VnP�G�ܳ!J�/T��S�y�ހ\X��z�F����c��J'����ܵ(�1�_�`u�F��,��Y�ɟʬ=�շ�0г�I���DM��M����I�����u��Ɛ�l�@�5�vI-_��2^~�\o��o���I'��)\]�׺yg~QN����Dmm��/ح�y�p_��-����sS�T�qc�V� �P��L�\�M9�M��Pq=U���~$�y-R95�� }ޗU�-1~>7a��^:c�T�O-�X+0���Ov[4���$n��$� ���1�%��������ڎ�#����������Y�M�����(5[Q+��f0��"{0�������;��E�[94�d��t�bJ�y;��Y�� H�k��"b��8�ء=��������Jv�ŽƠI��tP��ҷW�eV��b���7]�WmXF��I�s�V��/@ڠ`���a,(b���-�rD>��9v�>���
#zJ2���h`��2�!�c����� i<�\�����~������!��!��L�����p}���>T����g5�!�$0���5�z�(��-ww']��%��Н��"�c��:n��3��ތ7UO�.>"E=VW^��e�%��ĩ�k"�#?H��h���	�_#t`ʵ:�{t�������o�üc?��1�:����V[�=�/k�=���1���o�	�j>?���[�U2hs��[*t���cw����Ԩw���ޏ#DL�� ���	����xy��h�1J|~�k�o��-����kp��6�؟h�I� /�W����FQ]�kLuR�D\����Yj���5�����M���|�h���\^N���t�ֻ����Z�H�|�4��Y;�;</��U������^�eƝ��Br��@e��q���K����ы���9!5�����}���^�!����ю�����Au�9~VsM&���3�(���jU����.%H�$��H}Bݲ&�hU�w7��!�%1��45T+v�OFl\�lMwüb~�r.�����5s�L��7#��V
��ȵ����-�F��1�������c�:O��z�8���r��m�r�J��y���X���?���72��}q�����,U;����x����RJ��ܐ�8p/�離�N{n�/Iۢ�܏��ލ���>�	g�S���	�U6�V���*(��gų�4���l6�Ѧ�����-��2d�s��r2�� 	fMHW�IՕ�\��ْ�\Y'�U��*9whE��\������v�Y��l�L�W��d{k�Jo��r�5��0��J�����=�ֈ]�\T4
�A)w	�o�,����^�T�[�\�ĹD��k�6����$�䋍13�ץ�[G��8X�+:�s|�^�Z�>�"Ul !���u����W�����Y��*�qқ+?�>e���HI�� ���N�F!�v�#ӴW�,�M)��qC��+6R!��޴:a]#�*�J��;#\�T����[V�^T ?x櫥���؋�H�hѸ���c����<�#��] �#�I�z-U�u	t�`���Ghb\�A�D�v�)��L%G�ȯS��
x�21��3�z/���ee���7���K5s������Mz��]�lR�3~=4n���F�}���)�Ԃ�3�OZ�1�Q<����{h�[��L��6�M�^���w. ��&�B\'/��O��o`���c:^�%ѫ��@��F��������G�갌�b�O*�<nf��bP1�r�yn��E�=5��UC{F:݂:8�&AF�?f���� ����z���پ��¢0��mʠ�M��k|f^ޓ���s�1bD�rB)C�,e"��p(f&UG֞��*jV�+X
f^]��Vi�vUE��zv�T$
����H|vu�`b�$5�xU�m����`ө��3���k��솲B^,2����d-��`k���KH���ƻ���X	�an~`K~���yH�ة�Ԁ��.���.g�8g� �����Xߡ�6ܺ��=��rt�v�����r���7�:��,�".�$�u����*���jw�A��0��,��4tm	ҀAeE�s31ȚAC��[<��p(`��/웍���:^�x\ 3����%�����P�L%�VH~��mƔW��2��f�6�q�"e~Q��������7�2shx�m�8Ͻ�W<��U,:[~:n�e�>A��oq�v�	��%8��3	~,��>[���%�odn����$@� ��w��&�����t�n���v)�;��i=��wx�`EL͋�X&���Jnv�-��n��&4쇈4�.P�~�2��a`�K�%6%u��x2�Ŕ\hh����[P�N-gԎ�͈QW#&7GP0�#}Q}#�:)�$롺ON��Hl曊;�������`�H&��c<1M�[4���'NG=��jG�y�/`��eW�k�;����j��Ⱥ�f4��2.yRرs��ʲ6᲌n��pk�Y�?u;*")���$�G�}�(\�FC�6�*�!���GGH4Uc'�{	�NQ���#FqF+î<�Z�
�UNkd޸�h̚�K���,�W���I�����K4��i���p�I��2��]~G����!�""/69tO��')��GѦ�k]���-
�4��mL8��r�z�Q��!��;+�-��R��������Qt����{�Sz�%l��_(�$)m��5OG�T��/��Ǿ��aR@����	�ApB��ܮ2����f9�� �;�T���Mh �;qȚI;ĹM CzU���^v_�t$"�.�~�D�F|^`m��T�"������gB��H��P��x]_�O0/��w�D��L��\��Q� }n�����3mN\a�n�������ڍ58�wz9�f��U'\���j��>�Qnf�WE�?��?�V�������*�MkRhՀO^v�h����E*ǁ��~k�t�.�_�/�瓳rիP)U<�=�U���p4����_��7��^��J�v��i����z(Fn�h#/�p�&�)�@gS��x��J��=Pu�Q�;ۋ�+��_�������ګ�io
�(;�����ۑݞ9~Y5�<�3aZ�w�����	բ3�QX�9�����ӟ6�ĹVA������<F�=ҹ���'��!�g�NId/0�����3Mx�~�Y	Xǵ}A���T!Q�"\[�U����s�?0q��*E��^4(jR�f�y����u[��u�v�x���	̰`kW+�,����<Y�i8��@�%��&
J���1^)�g��jВVm!.�b� �e���GG!y���W�/b�Ǿ�TDh�+I�����Ǽ9�v�.O�$�!�jV�=ѱr!�&j�9�����E�@���%�/�O������ʔHմ�]�D��7Om����LC4x>���%�˱2>Y��U~@(lr��ʗ33��e+"��*���m�Ъg�9��J/:iV�E�y*b��{^ *�V����jK@�Tp 1��	$j���{ǽbf\��/��-���|?��F�p��+�4z�'�\�f"�ٍ�刄b�o�4�@��<t��a���x?}�����K�x3	�B�,�ȳY�/�#gp��*�C�3Z�w	p,�8����($�]'�G��GL<�D�؇���1��Xυ-->iޕ5��/������t )��df�52��,Lw�~���^�	�g$��ރ�ֵ��s*[��I^��/��7v������݉#aI��f��$�H34(0�gng�Ħ)r���B�0C����J��e&�t�o���!�L.{��;Kh&�*	�{�s^��3��{�q'�0�<�K�<W�%� SA Q�?�M��h�*Ӂ�|;���G�R��2nm��#���@1��r��|e�\��;��9앭"h�)��>���Ol�����(w�l_w�^�15�aY�a�W-��Mt��ъ,˱�V��S.:�B��fI�Kje!�W��.�\��p@�*:��Y�x'�Ѝ�+X�Q�L��h�`�h�g�*����A�I�]�����L��+)n��m�b�͊)�un� vS�w7��F���a�k��ץZN��YYpv|�X��N��ùh�_�Y�ZODqY��"������Bll��-	�%�������7;b^��p54^�f��=i���|�<w�G�W[�S�8�e�JqlLnܩI�Ո�yQ_T")��o0�Ԅ��{\8����%�I�@M�0�� P��5�	�����.�� �}8y� �I+�t�e�/���Ʋ�W���f����6_/d�/�~�s�e `=���o��0�v�~�.'y�(d�_�P�P�7g2V�ى�?�-V@G������$�_����������Ǆt�t��������O*��	=��-���8�V�ܲe���L �'$�j�9D���\{ [�+��%ߏe�xh(*M�x��c�I�����9TwA����d���>.���jI�{�U��y��y�7��J�C��{���_�lμ�l������&HEB^�\��{	-������v���f�Hl�rn���O,�T��/Q�VYc�����O�~/-��/�ݡ� � ��TA#��j��U#�I�Õ��Ƞ|g���B���RB�s�}Z=�����ʼޝ����,��c�m���|"��~Eh�k�����}����ٽo}��5!���5;^�=�g2�2`�kfޏ�*��gG�D2���H	�t~,�P���7�7?w��
6�ջ�?
�=�ůh�P����&�>�Q3���齸��M�'+�T+��>X�^rl2�m�9�����>pS�Q
O�|/T�`M�BB(�QzrӲ�"�r�Ѷn��3a��\�W	���������v�+o�vu
昪bp�E�(�A\�&g�;>�H1���p2�4���0�i��|	��H�1�*��qNGz�B�ShŽ��mwQYᰱ��a�q�=y����3�#�^� }�-�[;[s�ښ.x���C���̛�e/a�q�#�2'J���Z����
?��a\��2���u�����yf�χ��.���4D��G:�Iiz��X5[�+�� %g#�^Rci���I<�f�����(�K	]괾K��ۇ�5�`wyp�8yl�t��6NC2 �[�u�B��h-��Gk�<���I<�2��!�*�M��>�4�S.n��7�ýV�=��=X�Z�_�"�F�ֱ����ʭ4�jq�`~�/y�[�yxg�3$Hdǀ�;���)lw?��N� ж�g�ͣ��^�]���K����KR��̌�Z:�M����7s�h�0�Ɵ{�M(#t���5��F�8U 4<@^�ˮ�cҝ4�������[ZJ�T�F<�?%��ud����Z*0�Ja3P�Ӹ_��,��cJ
��*ܕ:ť�Chu� >H��Z���%�5���5VK4��$�=�9���r�s{ݓڜt�c�5�Iz��aF��m�IT��<zu煶`k��W-���hݔk;%i��qjYG;;�?>J9}y�X1��z��
$����V��XR�C��l�t�f7�kS��lAi�V�L��U�y#?��ǥ)�y�P`�+�Ka�0}2��-$��}Y����-�r@'Y�%Y�db��=����\�3�Ǡ�;!<i�f�k�~�
�i���bt�5C�R�� .�r�V�X�
(-��ט/����,����#��0'���Y#"\����[e/�Sc�N&w��w�sXFS�3��EI�2�Ma����8�V<@ ��hMϬ�����k��iB�z�(�6�4<��M8��F��)�>��O���?��+�ѥ�H.[�"q���/	Z�S�xO��gj��_�ٙ���A�.yZ&W�4��e
�����Z�P������q�;4br�e�P�'��#�x�\��j�����}����W�I��Ƒ�ϟu.�<���-}��!`^kԪ"V*����`�:�P9���tvf�_#;����N���������)n�J��h��lzņܦ{�K	zAVLe	K���^�%2y=Q�h b�J��
�qa����lD��W<uQ��]�~S}ف�
m��WRU��_��pk1��1#F�FUI���c��tǽr��������{�z[,�x�@/��EY:	�� & cH����w$�!U���&�ԭ�����_�z;7������"��5�}q�_�}vN���M�������Z�3�юo�EN9LM���B��ڮ)�bJu�ɺ���y}�.�nv��9Y��+�e=-��)I�'�W)!q����}�P:� �zYP�Az��'�9-\v>�T(�!�w������/�ݶ^z�f[|��:������"Ŵ�v����օ�}�O�^@���Z�$�c���Oq� �{�Vb�w`؇}���8�z���)S>�SjNc���mӊ	����ܠl�H���^�t�=6�j�>>��Y��ZࡂA$/�������YEף�������W%:K@�We��g�W�eٙ�n��2��Y���c�B��O5nP�9�Ƃ톉��x$	�CW�I�5��g6�&r����.2�zȼ���k
-�}~��b���ʇo�/a7���WƴI�+�y5hQ@��`l����)][H(�9�����fhZ���u��վX��k�"`�ց^*���vH�4�_�J�v��N�J|��S�������n�%�vpH�B�ӷ�s|'>�Y��z�K�@�6B2�N�����"M8E_��Ϻŭ�"�B��Ѐ)�������N�����q)���I�<z �E�����_��!紹VF�Of~:��k���L�eN��]��l�Q����MY���^��3*&{~�U�:^�B��^����d���l+��@�A8��Z��*҂���e��`�2�#��C��u"a���hD�A=��iGO��DQu����R
Q�6�c�`
G�,R����o$��]�E�maK�)�"k�!��c��~�X
KݩR0BnP;�0c�2���b�>��\c�e&�=������r���?ō�&�L-@  j'�JdS��a��簩�Jv[" �$� y�;'����v�J��ai,6��9)�jx�m̼-��93�=f�ѴK(�E���?- ��*]��i�G:�E�k�?wY쁲���=�������ك=��a�Q�����7�~��4kqvR5\��*�88/�I��~�HG��K�m�i�c*�_�����b9r�<%y��#P.H�]��}�O>Ty<�I��s��RόV���a��H���.:�~R�m�z��<���Vr;Y��<�Em	cA;��V�j�S������1#X&n�wx<o��4ԟ��};s��?��N]��@I�8���XZ1�p��A�����X�����c�?%U٘C
Qw�����7��+��}=6�&P�د� =E"�����A~.�q]^He#:Ч�����K�V �V'��i������}�C���i�բ0�SɳǜT�=�����_8��\ C�q�C�O:P�߂Ʋ�謿�$+��V�׭��	�$��Ϣ��,�ӏ�kT=Z}��ݓ$��%:�*`��NփIQ����&>�ƻM���-��W����w�h�(�ȥ
��%����*�σ�٠FT���eUW�0=�_T���!}9���Y� ����+l��V��a.	���_�9}��zD^�*t33{ {}��]��F|E�b+��C�H�X����� ��!(��W<%���M�G}%�������V4�B��R����NlQ?3qh�~�7�7�3�}_خ!5�,�y��mBU����a1��J?cv����	��p�n["�~�Cq'D�P���R� 9��o��my����D��o"������;�v�9��p���g�K�K�*#�vV%k�v�.����gйs���i� ��G�L�M_���DLBD�lC�ǘSC�1_�wl�N� ͊�J�lg���cD��>*��y���YU|��4�_UC�4�+ �%� ��s�j��8�_�y�z�|��~j f�&%�7@��~J���,	�=�&�3��l��}|3�̤J�>l�~��U�:���x�6ʰ5��y��	�O�����#F��Z`BG�4H��o�'Ҕx�iJ�:�r�k�B�x��I�?��؜)�^�d�gtjn���
CO�JT��	y&�]�r�l���6�z���_{?�HM�ޜ�]�д������g�Յ��	+L��˳�ol1���C���[x�k���ci�/��F�>��ٔ�U�eb��ƅ��.6Te�~6=�M��c��k���:]Ǔ�u�<�jw���q���PnC�h�rm��J��L�j�I�!�\��WIy	���Ere� �+�C�@嚣��̘f�
��	��)I��te�V�4D���F`�¹�$�Tz��EUq����r�N����S6ǶS\�BB�|P�xcBZ{�EB5����U�РW�$�eX���}��RH��O�_#?�l���"���r�1qJE_=l�w�[���2��L4��G硬���'�J��ŎTT:�.�����m�2���yڼf_�H� lf���(GT"�Á�j��zY��0>�ݩ��p
�P��_�o�������Dt.���Q'V�������իi�֫�ݔ\
��)%,�o iK9�gt�+������6N:V��$�u�gm��=�b�ף�Y��e��f�U�#�aP�R��*?D�}O;��ѫgm�F�aZd��悿Y=2Mm�Ab�E�<V����v�Z�f���J�S�3��b�v*%���~���n��a��75�a�f�C�s�4%$P���M���rϷ2�0�lx����l��^1��k�cfCo�Y�u4�/'�&8���Eǒ�	`S���P�/ kp
��Y�)��U�q'M����cL�\����žGs��n�{��ݗ�StB=�1?X���:;�"�َ�_�?d���g��'�-Β����
�/6���RlH�@�Ж�T���F���1<���å]d;M�"p5�e�D�ɐ@�vf0Sk`�h���(�Ќ$��h
��&���T�^Wd�2��;$nĠ
��6�7�aVJa`��g3���E#+\(3Ef��B�s.@"�BD�x޻����g��`�	/��'Mz��)!��@T б�R0�V�J�xbl��*;*�1�����(�~[�Ի>����r��W�:ǹ�y�k{��|��Ҩ��%�r*Ln�H_�j�U�2�A�8Ne��_�Q�O+$:�H�|;�1���Ƭ=×�pt��<m�ȩMs?���2c���Sj�Q�@��������b����U?��M[����>⮵f�����V&�{�	�%�խT-׽
� �x����ɎYf"U%@z����?�׽9$���7#.`��0!2dGOO7S(/CZ{��D�����g��n��*��#ăjYyLK�]�w����N�@�鉁CG��զM�q~0-�)c���&8�H�;�2S���݃��l�J�˴3�������l��q��~�|�r �]+dx_{��E>�~��h��1��;h�i��-anƔ��0D��^��C�A��K���4hW��o�N��n];�Z34ݮ����;�2UO�3yx+�U��a#C�w;�_��������v`��oq�y��g�s�L�޷z�,�Ȟ&�#�)d@���"��T���i�~F�32Mz�*��E���}�`�F�j2�5����ќ%P�8o6[D��%����/B��J���rH�%L�[2���4s1�k-�*���K�rN�t�-� ���HT�b9�%ű/y���t��X�����c_
܈�4%�&^}�����y��e����<�ߖ <��{d���{R����ՙO���A��v)!��Q !f�c���ӳ!�w�<X�/�JhC���M��?�����#/�z��F!�Ar*��6��ݒ����OG�Z���ġv��tУ��3��p #��ׂ��I�5�5X�	������pk۽5G#-�wy�(I#?���a	��'E���_r�X���x��~clZ�Z��4@�x	�s���L�yLq�.'ν2@/;�ZeU�'��t��n��?��z��0h��`";�]�?z�9��^ݑ�|0?��U{Q%Ø���r��Y�X��_�p���hD^��1��":_m=o����-%Y�ҳ�W̫���������U��n_�k�{#-a{$����*�lRh����#TJ殚�D��t�g.����-�p�z���I���qT�x��5�v�Vw�$�.�v����jm��$Ҙ?��)�2��(����]S�����%�k���'��g"u��`D}�0�<w�M��f�!�����w��/�G@V|�cI}�x��*2���a���}���&�l�C�1�~[���u���%q]�O����X.�S��2�~��3�\��<���u���cp8U3�۟�v�/d>�瓬��t�c	��J��\iBQ��5�R
D�+�q��<w���?'�s����\�)d-dS[}h��`a��a�4���.��agd�Z�����v.��+�C���Q�+���>�x~�k����<��1��Gә�Z���=�+�xO����Q3�&��ύ�mvY_���_b�<K�a��Lg_n���\5N�ћ[.����e��1����?�L�a7Z[�9�+��[��%��˯㧡_�t?���E�\�q��xaߪ@,�Ĩ���Ű���ve8��h$�����D=�oE����]��ѬgdR�MuB@)du}�Xg"z��m(	�y�&�WB����"����S����z�
+�½�0R0���0��xH�O�fةk݃�0�@� �*@�Kʈﴌ��0�M[$�ټ=����9&���,�W����&D&뒅����9��(��X��E��ҍ�_%&���j��}O��K�D&x���Ŋ��إ`�Z[��<ᕰf�E�m�P��3����t��W� ��f��pk̤8!s�f�l�m�\�L�P�d���[�{�¬�=���)���	��Cp�b�fn���Ǳ�CA��:>7߇K}(;��#X|�N6�oD{�:�%�Ʒ��_-7(v2f�N�,�F<�����k?�y�����m�?���7k�]���l��Uc�@Q1C���4)]8c	1}c�ב�&�KP�#gz��)@�f(e�8b|��^}9X����M	��Coט	1}+�T�]���&>�}/e�GH��0�L
�3���Ww����
�����X���S9���X�0_���j��Ze��[��J��ߊ��)��?�K�L���!X�Ƌ_�&ؾ�כt��J޹�/��H>+�Kt�2�?����H/X��@����Iaɳ�f�\cr�>ZL����+R3҂([ɻ�E�k)��$/�T��R��_�#���4�ĬF��T��]��.�2=�h���I��)�"y%d�s.���Wz�Iq��E�+���Lo
8u��R�jI�j�$��2�����[��D�B���.H$QM�v�%���;�v�1�����-��܈ȋyQ��@�>�j�)ypμ�М3�u�b�<��3�/铚�+�
�	����I�8ہ"�Z�*���v�����9���"�c�%ι�x@�U����;�f�<��KP'�d?ɔ�߀+�7g�y���ɍ��}"���ǋ��+7!�+��@�s���Wv�B"wK����7�˼V���c�:F��]��/$dq �4é�؃���j��oO�f�mZ@/U;5�Lc(3C��˗ i��a��Ϥ�6uH�LF%<l���!;�F+G�M''v+a�Я���3��*4�g�fȎj�!K�D��b��L����   O�i��㸗��b����W�}a�_�!�� ���5I��M�a}4���`�O�<�?�G{��j���ծZ�a\��2�	��nɢ�e8�3�;:Z,�.`6�3�2�"�k"�4�f�U$e��R��+:� ����<�?^��=`M��i1�A�{-� ���� 745�7��5�Hm8� �_��%A���D���G��)r�����O��ׂU�ʘ��+2�H��P~���FX����R�9�n0#h�;9�&����ֲ�x䠺����*t}|s�$�xS�|���{�UhJ=H��v�Ƴ�ـ�r}Z5��g��ڀx��
^��-��z�Wsp��c�gp;����'%$0�Hc�����ȯfLUcJ�6U/�
����_��=&������u��AJ�9��X�U�w�P[v}��������A��q�-�Sq߀8[sȘ`a~)TU���775�m/<�q�Ue�S�L�9�S*���T9����Cj>��:U�j<k�UT�IIg�#|�0��c>;����.JC�BXv��B���uF�����[�D�/-Z�T�hK���5��_�i�`Sl�V�-oŻݨ���e9G��,�T[�o p�y�1���C�X6�ս��������Yq�3����'ܨ�3��B�f��@��)���n5&��R�K�[,i.�v��3O�bi��նڐ��l$���;�|��u� 퍑v*�119N1�n,�4�	J	UWqZ1y��~�AŁ��Hx�U�r �Vw&2��> ��j�Aآ��sGZs�:Q�Z&>p��g��&���[�Mė}�����W�%�Y�ȭT�cl&�QH,�৙m���] �?[;��H���p���X}+�A���h�A�rs�׽�?�؛�Rɱ��@���\��5���7�6����eSn�]���0��C(������p�Do�]�īʅn;�#n�=I$�":R��X����MwG�!��}R.Y��*8��@=z �UxpAY�a�8��	�6��F|	Y���O��&�tAUr8a�e��P�j�f\��Q�j:G�������C��8������,�U�� i5q�0��/�l��iy)�����'�q5�>jJ����C�T�c����N���nU^,GPh^b�	���,� ��ҟϨb�����Hz 9_,�9ک�ROlD&y4: ����sGu�*�كPN�v�p��[��-�׮�	X�q��A>zS�a��I�
d��f{_}��¨��U�i�2v��sC�K���ӽ�ao Sh^��?-%u���X{�.���Ӽ�i�YLW4���I+�N}���m��p�5;˿��\���f��֖���U�>Az����o����<�wP�0mKCSzߘ	�a���S�@\��o��M����c���A�y���K��m��e����.m��sQC�Y6C�V&����)���b�b������fWB�"Q xp]?���E�4�5Byǥ_#}=�:�ُl{r��(.���7�C<[���G�p�BH<����6a�`�1�Q���H#\��,4������^Kt����{�����[��؄�L½䂣�B/
J��;-����.�`�H�����n�'��H� ��sٟ���ȡLu���}��G��k�.l�xV�^�;�*|]H Q)�����R���r�uYDni�mB��G�(��k;�-n�[�i�����%jwL��u�o��@m�aC,n�����X;��l]����5���ɢ�u�	�)��{U���VԔ�{�b�1(
��zjFO�ԣ7�/>��^#�K9.��+�b�eae��,&&7o�Ed[�J�Kpƻ�|�#�X������-VM1���f���""u ��ٺ��GC������+��W��	������)��TT�?�<��H��7/��2�8	����Ge�����2y�5��PQ.�����D�M1��+8�����Wi�* XA�K
�D�V���:oWMA�����z���)D�{�'M�4p}gZc�����c
��0ޡI�7�X�D) =�_��Y{��t�fb��R]�r��Ļ%:Q����2m^(N�O�Y<+g��t��^�8�@�Y������)�	@
��È~��C~����<��w�C&�j��Y1���a�jW��I��żMX�m�j��73�3��p|�����S�(u�t�1.4��EuQ s1M��؜�̷��c�M��t�~ឦe��CB�߬'�?o\�a�Q��Ј)��1^úN{�S�M-yj�-3}��^�mc
�[9��l�3��ћ����k5����d����L<j�C��e���倩��j�=Q�kԿ�$j�������Ӂ�q�;�s�+@�*�ib^cBO(=�I�$*Z��n$-�]!��+��Ce���q3>$x�3��[M��k�z�QU�
�e7�æ�K�����-î^��Rl���' ^-4=�f6>�k]' � |d�*}£}Qk?� �1�b.6�\�7~�;]η8dC�1�a���D���RW�^��z|��H�A\�������FNȎ1F+�P��A~O�y<�
�lx��r�S��W|w�
�з�"��:ʩ�/"ve�*c�j�98yw�� ���!-�X���/��u!3�}ɜe j���s2��-D�X<���:X� w��TriA�[:���7�`�^���f&?�������VOBϮ��u�PmE��+�2�,0rB��$�b��D��S�c0�ȅ�A��Vҝ4R��drCai���J�
JǾ�H���L�9m�J-_��7�p��^{��V��qmǣ��J��Tu��(�e��>}�()��B`lhL`�8^r�2�1�h�@8��Kt7{4+UqN��U5�ݗ˘"������I�f���u?��|ᆩ�d�ˇyT��{�*��V	Q�Ƞ�UNj��U2
��mRی�D�J7'>h]�g�,;����X��ʨ�d�lW�R%B^����݁{����m:V>�èU��G7V�3���}���nx%�o�Lr}�	ݱDX�i��"�Չ��i|�]i�rm��Ҍ�p��D�	�=���b�A��2�)Q�m����0?��Դ/�b��X{�s<=1���>�v�������@��8�1�\Q����Z~F(���CՊ�����(�`g��1����l���x���7�'���v�������j�IX.ѕ���C��g! �d��P��\R߱�CJQPl���h"qH@�w�H��"ΦK��S�,TwUOx�
�.O���(,y%��E����u�=�5���S���,H��x��m�0��>>g�!BJ~C$�yD%�\+ ��Hh����I�:r��I|��5���p�f��=,9�%����Ke��Q�M��H�X���@�@�����M P���p��-�pZ�r1)3�����\�����0C{�1���֔�so��!���Pm���	f5i4��2�� F¬�`��ź�5�B�<�7��`��x�Ҥg���'���7i'*�e�g0u
U���Y�2.�����ƛ|^�d����h���y�Q�3��E�?̏r�~|Pc�B�{\��ﷳ���.���Pn9�=6�n�� ��@����V �K�f�$77�Mkb pw�T�%��ܛAc�B�0�� ����O1v0�!�$�W�,]�kȸ�ǢY{P��<ǖ2	��Y��6���A
)K���JH�|��%ʫ�ǧ�]} 1����E^d��o�F�[����0ؒK�1K��h���F�&R�`Y�`�p��p�w�0)�x��~{�ݿ��ǪC�,K;���(w%�8�v������#�(�������X��^Q�������gG|��	z�K���d��ض���;��;�*1�=�/�)4��.`B��U�"|���S�x�a� j�e���-����%����[�c6�DI����c��`'�M�0��y+��V��7��\#+ۉ�2q�k�.�wa�MA�Ϊp�uT����ތ�Z#b�o�um]ס�8���8�Z%jP�hi8ɇ�/�2�Dr_ y��� �/�cV�gg���Ic;�`��/��;�:v���X��]����*��WZ�3��E��7�PT{�	h~�"��I��%��a<c���+�$ُ��Z�Xj�J�O��!u3��+���g�X+�nq>B~8�@�9#�ӡ�6T��%�9U���4�V��iU�����26^l�c������'��4��NV�N��K�Ϝ^��e�X
��>��7���L�a�Cؚ����br��T�
��^#�C���K�/ ��.}�Qq�y)�_�7��2��dd �P��陋�qU�ܿ�
�"$�ٹO|� ��jό��Ɔ6�:�1�笤�
�� ���r ��!l�5
�jU~Ѧ��l�1�lh$�@#*S�
��+��95��.��;p}�A�>�ܴ�)��5;�Q���k�"��=c��#�E>gE�~z�{�i�W#����e���p�ZkB���̧2�Y uM
����<� ��$#?��X��&��)�\\E����N���($LæCK�_<k�'EJ�	�Ib�?0��-:��-���V����c3��<�g&(7n"S��D��Z;�\�Ew�nYu/����UKoBH�o��~se���YR�<'K���*�Q�^���ق<���^���Fa����k��%��4��e=��nrlyz?�h����{5�Z���n	x�j
�p���8��)9�{r��_�3�d���v����vj4l��{D��������Z���;a+��fxi��Jm�Oے����=Ͽ����cM����-�;$}���D#x��GD�f�c�����Mh(PY\bG�xS�
%�]4֏�~z?��T=W���5R�/��Rbp|}^��8,�8�$6)WMa�L0s8�	�U�Q
�=.�P<�>���}�/>���L~73ۍ�ڻ���1�?�`����7!+��(p�5�ſ�1p!g`�~��"��#�����[��"̍.~"p���k.ƈp`i{,o�9X��+ǡ����.�y �J�K�ш�k�5���j�pJPfQX6Ԑ��O�D!I��Ѻ�+�2��������=T�_
�2*�[����}7bĽv� �uV �R����r����i[\���+��+����NW��:��w��k�`{�m�Rb~F=1��U]��6� �Dς���:�u-�heC	��`7�P��ތ�0�(�@{57��(�&d3�p{Q�*-g��YD7��iB+5GE$��rexr�D��c��A��I�&�0�>"`2}%�'���7p���N>)Vy��(["�Ю�#[Gf4\����r�u�6��z�G�r�vDb���ГOl |8�y�n⸕���]f�A��bOUr~�d��|��R�@��/7'_V��O�4O�D
}R
�B�kAlA1�0���+>���v�ku=���1�ߥ���U�d���@�"e��A܂��,�~adU��c�!�6��9k���q}�쾄�<�a&?@��&J���v��Z���:[��u5D��#Cv��Y�
}��-�;�)Q��Ƹ Sb���z�L׉|�Ow収5)D�t( �$^��
���\V�\��W�䷟�|�w訞!,<�m�ӷ�b����CW�E|�������:/�\ (��w4�&�p�@|4t��D��Qj���au�91\;0�kh"����)�,U)j�%c�,�ҘR�رIM��u�ٮ�
JG^���SE.���4�T��NT�.@�0��b~y���D5��i�a��x�Y�E��
5�T�5�z_�+UpdV�h#�Th��
B�#M9�׺ g��`Ppe �8�8��t���q_��
<0B������_���N�cyeԽ%���;��P��/dP;�J�Qo�f��}0�&E��p��[o0���9�qG�6�C��a�q�i^@H�#eT	��%�9��A���`�ʰK��7�By֪�"��#�P�(��ă���O5w�}J����
��+�9��A�f`y9�or��5��`�˕�ٟ[N�o�UZA!�M/�`a�y���+$�-+@?:�X�8k�����D�S�f&�l�l�4�\��45b٧���Yux.�ܞ��;Rr14��}s*�+�� P��\Le}qC�K�F��c«S�;��Od+i �;��H����o�R�#��0�*�"�@��O�v]M��kُ��Q�j�n�a���m>L�������+�@ �LM(��׳M�^�&-4O�l�_����p+�O^͟���o���p�tYmD�N
����� �Q��c-ʋ��w���9dY�]4�k��u2"��|*{�D���{
Q����7;�?��T�!IG�k�B6���jk�=�Vs���+�����M9�1�-r��B{��N�X�
ZͫSF��%�B�	`���-�c#�m,ۼ�f� ���
lz�������~���,S�?
�Ǎu8&�a�{����R�2#�/�X���<��c�7eph�td�l�(G�+1
��ǆ$�d��a� ʻc�$�pE��{̉��w)���0��1����O�����m�o��b�����%1#&�`�4G��]�McQ[�	��G�K)q�	:
j��,��o%E��Ci4׈������\�$-J^8z+M?�w�ҳ|ʔbH�K���#�.�j���>�gw�D�3�Vӹ1���
��SM��8�ǦY"�{n��!��I��u�B�����B�q�9d{~���][��z��N�'��e�Ҧ�w�L����9��Y�ri�7 CM#��a�_�卅�y#�<�z{�����\��P�(�+�7�h�M��J0��h��w�;p�����TԱ�EMb�%.\m��{:ef�ڹ������(�l�ԩt�^��z��G�,?[��DA��'~����Eͺ�?�d�n��tp�g���0��5��5���X��)��t��e�,��������0d`X��ϣ���q��!	I���b)H`�1�/yIAŀ���Ȍ����!5��g���, d(}?o���������)�2��A L���Rܭ��֭W����%�\��E�F�s��g�Lu�*}{�b��	6��~������K�y�Y2ff�� (6$�n�9����� ��+�q6�v���o����D�c��e����v��N�#:W��!�����Q�NE筜���L+��}���<> u���f�N��u�~\�:�\�؞0�%
"�m� k�3�%L�L��1���Q�A�K�.��J�]���� 켳g� ���H<P�2|�S��ﺀ
```

**💡 Solution — `images/pic-person-03.jpg`**

```
    ftypavif    avifmif1miafMA1B  @meta       !hdlr        pict                pitm        iloc    D        h  ��   (iinf        infe      av01Color   �iprp  �ipco   ispe      X      pixi       av1C�   Tcolrprof  HLino  mntrRGB XYZ �  	  1  acspMSFT    IEC sRGB              ��     �-HP                                                 cprt  P   3desc  �   lwtpt  �   bkpt     rXYZ     gXYZ  ,   bXYZ  @   dmnd  T   pdmdd  �   �vued  L   �view  �   $lumi  �   meas     $tech  0   rTRC  <  gTRC  <  bTRC  <  text    Copyright (c) 1998 Hewlett-Packard Company  desc       sRGB IEC61966-2.1           sRGB IEC61966-2.1                                                  XYZ       �Q    �XYZ                 XYZ       o�  8�  �XYZ       b�  ��  �XYZ       $�  �  ��desc       IEC http://www.iec.ch           IEC http://www.iec.ch                                              desc       .IEC 61966-2.1 Default RGB colour space - sRGB           .IEC 61966-2.1 Default RGB colour space - sRGB                      desc       ,Reference Viewing Condition in IEC61966-2.1           ,Reference Viewing Condition in IEC61966-2.1                          view     �� _. � ��  \�   XYZ      L	V P   W�meas                         �   sig     CRT curv           
     # ( - 2 7 ; @ E J O T Y ^ c h m r w | � � � � � � � � � � � � � � � � � � � � � � � � �%+28>ELRY`gnu|����������������&/8AKT]gqz������������ !-8COZfr~���������� -;HUcq~���������+:IXgw��������'7HYj{�������+=Oat�������2FZn�������		%	:	O	d	y	�	�	�	�	�	�

'
=
T
j
�
�
�
�
�
�"9Qi������*C\u�����&@Zt�����.Id����	%A^z����	&Ca~����1Om����&Ed����#Cc����'Ij����4Vx���&Il����Ae����@e���� Ek���*Qw���;c���*R{���Gp���@j���>i���  A l � � �!!H!u!�!�!�"'"U"�"�"�#
#8#f#�#�#�$$M$|$�$�%	%8%h%�%�%�&'&W&�&�&�''I'z'�'�((?(q(�(�))8)k)�)�**5*h*�*�++6+i+�+�,,9,n,�,�--A-v-�-�..L.�.�.�/$/Z/�/�/�050l0�0�11J1�1�1�2*2c2�2�33F33�3�4+4e4�4�55M5�5�5�676r6�6�7$7`7�7�88P8�8�99B99�9�:6:t:�:�;-;k;�;�<'<e<�<�="=a=�=�> >`>�>�?!?a?�?�@#@d@�@�A)AjA�A�B0BrB�B�C:C}C�DDGD�D�EEUE�E�F"FgF�F�G5G{G�HHKH�H�IIcI�I�J7J}J�KKSK�K�L*LrL�MMJM�M�N%NnN�O OIO�O�P'PqP�QQPQ�Q�R1R|R�SS_S�S�TBT�T�U(UuU�VV\V�V�WDW�W�X/X}X�YYiY�ZZVZ�Z�[E[�[�\5\�\�]']x]�^^l^�__a_�``W`�`�aOa�a�bIb�b�cCc�c�d@d�d�e=e�e�f=f�f�g=g�g�h?h�h�iCi�i�jHj�j�kOk�k�lWl�mm`m�nnkn�ooxo�p+p�p�q:q�q�rKr�ss]s�ttpt�u(u�u�v>v�v�wVw�xxnx�y*y�y�zFz�{{c{�|!|�|�}A}�~~b~�#��G���
�k�͂0����W�������G����r�ׇ;����i�Ή3�����d�ʋ0�����c�ʍ1�����f�Ώ6����n�֑?����z��M��� �����_�ɖ4���
�u���L���$�����h�՛B��������d�Ҟ@��������i�ءG���&����v��V�ǥ8��������n��R�ĩ7�������u��\�ЭD���-������ �u��`�ֲK�³8���%�������y��h��Y�ѹJ�º;���.���!������
�����z���p���g���_���X���Q���K���F���Aǿ�=ȼ�:ɹ�8ʷ�6˶�5̵�5͵�6ζ�7ϸ�9к�<Ѿ�?���D���I���N���U���\���d���l���v��ۀ�܊�ݖ�ޢ�)߯�6��D���S���c���s��������2��F���[���p������(��@���X���r������4���P���m��������8���W���w����)���K���m��   colrnclx   �   ipma        �  ��mdat 
&e|�2ۛ@A@��)�Z�_u�ɸH����5S$
�@��܆�~��4� \�x�xpK�'���hIP���&9���o:?�Ĳ��R]	�]<q(VY�֥)f:K��K7A']��(d57♪���-���M�u�"୭d�sq���AZ�n 7OfYH��O8)�����y]ස�V��<�~�s;f%�pܟFn!���U�%��CJ_�7��E�����2ͅf�8��4��]����B gt�3셛�Bwy�Kn�߲��-�eI��jRb����֙̇f�ôf��T����A(\�{�N��#��PE�
řJ�Ua,H�0'�%��v�5�qG���/�Bn�u��Q���</U�ت~���!��V|�e�q�J��%pt���T�:zK������]��#{K.�r��ȝ5Ok�^X�kp��^��P+8f�!���A�[�7J������cc���vak���R8A��\�������R�G�뵊���ǐX�8��$�jS�)9M3����/�X�F:̲��;4�d�ʛ������������}�H��b�(e�o��y�?6��÷���D�p�@Q����5��潪�|@2�ǥ�:��l[��x�b����!��J��˄	��0?���P�3�g����t�0�D]z!��w"���Tl��jY!��R]o���%ڶo��+�v!2��v;`.4_{
;��T��i��J�S`��V���r�}/���0W����F3L|�="��1a��"پ&���K�qG�C�aבxT�ڶ��Z���O�[}��^n@��4���3q���L#2��-'��g������܆_�w!Pgf�t�^�im��>�P7ͪ�C�:�2Q�����ϝɋ]�E������~S�9�g����Cl66G��E�Ye>C< �&��3�Sj��΋��$fe�zk_U1��7��vY*��}��7�n�U�.+�s�ض$Y�;Mu�B�9�p�)z�C���<؋��`�K����>�����ͺ��<D��e&�z
�� n�(�W嶮�Xkٻ��3q��0w.!d�'� ɇgb�ЮPJ!�&��SM��%_�%��W�Z�}�%��?7�4�s���u���G�Jhf vRˠͰ���j�r_��T��ğ�RLZ+
rZ�T�q��Nt1UI*�'�^DC�'��ϟI�^&�_=�ne�JJ� @Zbj1��ه��S#ާ]AH��R��1f�F�q��}������$dW�sᒦ���)��؏�'T-��d��x �sK�Baq(���:�H����	�d��z�m���~�	j�<av��]�g���_�/��
��^P�����EZW��Yg7R��)����.�	��LRZ����{�j�S.�:<�Y��z�Mm��R������u����
���	ZT/MF#_+_o�L��������+�/�I2��{���ngQ�O�pm�f|�dc�G3ל��׸�i%����-e�Y�AFm��Rw'���^�<�L���GK��d�Z)
h�b��,�͂hu���[���#�x���X�_�u����8��4S.	є�3��u����+����kU�r\*����ы�!��S��?��"���y)J��j�1I�T��u)���_P��'���ev�r}�kSXzRZ��pEK��+�B��
V��`*������I�5%J�*RO|��E�.��θP��� ���W��-��
,�CZ��EE��Ļ�o��q���$��*��3wZ7��!��JS�/�k�/=��Cbp�B����Y���#��<�R8�t��{[6�/�4��X���w	����X���L�6�l�|��#�-�����"e3a�%|����j��^T$�wb�{�S�������Mh�N{Z	����Dخ��0Mv��>�W7�Á��:�҅M۴�$ȩ1+e.'�96��6xZ�y����󊾱N,a���* �8�;��L�&�Ȭ��I���W�	3�U
� �#S��+V�AB�'��o��?<Ĥ��3B�༽a,� �"A�v�1��l=/��~%l�vm"x<8����7!S;.�����L��^F��d<}_צ��8^ ���꾊����X��'<"�I���ym��S�ܺO!Iۏ��+oui�{�Iw���x���UZ��0u�o
EPQ�sy�1S2����`�b�+�@�"�0�!��Jy�D���{i^s5�ۻ.!㈉��n!����Z)s��M o4e�R�ר@V*F���J=�I���Y
Җk
i��7�����EV�F��kk�����|L����J��Ot�.~�s��k�ā̤};Tg�����5�~)�����P�]��;��M�3(��} �g�[�_quaO}��97�Ϩ�*����_��{ٛs���B�	�=���I�zA��,FY�B>��i��2GG�n���9�Y#�M�+g*m(`��]�ST�{p�[��Ŵ4P��,�L�``&�����[㍤���R�@G�*u�ؾ���P��- �'��w�)_�����FKkG�|Ůco��1%��@p�JG����`z�!g�����������!��!������1�]sh��T�2+��PV���M>��G��aE���e/����.��hP�����$k�Y+�ĭ���?�ϫK�RL��:%c�������
z3}���4�+mTҗm�F��8ێ<6I��=ޕc>�)٪��
���|f�v�L%�mq���+�/&}'��=�%!3PO�?A�3&j�� T�@>��gѕք��ոs�A��
��P^�̼Q���*��K�5��,��^�ZF�����S��ո���H��G�(˻��,��@j�9���i�s���2(h�>�|A���X>�w�Hj
���*1���<3����x��Tkf1go����`g>I�U������6�gIG�v]9�9E낵_Sl���.��mz�3j?�h��D�Y�0>h�4�=ƽ2t��c�y�Uw�eL XE�%�*�n�ƌ�J����*�D�BB5�����U
�b/ы9��r>b�����!���=g��8S+��f����9H*=�İ,n�oK�����7FU;{u�	�YY��҈�t����ڎ ��y<0%v�ކ��pT�BGo{���6l�l>F��6o�sc��ypn���A����:����$M��|�
�>�uY�5qt��)ˁ��[LV+!8�&���iO�*�]�U7f���c\>(�P+X$F�+*���\��E��D}�\�P���@��qr�P�����mh�#@V$�Q}��������_�/�1S�{
U� G�3n�F%î��X'�K`�Ʋ1H��{��a�aC�SR��C1�O�	Rv�]1a%�չ��-�W榳շ�F�\�}k0JR��f�Њ�ig�F$I����l��썦�iQ�W��ک|��hĉ>����o�~� ��
�i5�͋Z+N��2��o�G��f
yM�
�o�Y��V��3�cgqg��b4�k�j�9}��������W���4�z@�%��l��˙�織n"~`�Q)��H=R�9-�?�U���={��%�e2�1i~�0HdYꭽ��ׂ&*�J~ֈPa1��` e4��9�0�%K�Ts�N�'���x�����Y�1kރ�k��xBD�d͡��4�4�.��ɡ� Æ�˶h�gV�@�<c��rv��c�lkx�Ð����F�O�~v�j�|����,.0���5��n����=�4B�7ǭ��p��_�����P�P\�6C��^rf#Y��
uƃ��*.�ȩ��peQ�J3gdt�GJ9�]3��.�){gY3���ѰTa�"�C�.�P$�"a�׶:ĵ
�G+��-u��V�\���߂A`^�'�'aT�xޗ��ݶ���'A�s��{h�&����t克��(TV�X9��	��z^���D�֘(�w_��,���U�z�v��s[`�ɊN�@�-mA�f����[��g&�Bw�>q��)��b��i���y���Կ]�L�}�!�g�je�y��3.0dB��I��S�Z�9F5��Ff_�EU�h��?����/�%����a�Z�����9����G�hd�j���鲈DmUV��U=�_&�I�TD�C�#R����h��K81�1�t�Y��tz%d^��E]Q|:潻�C�L��<(�m�;�˙��:��,�mڹ��M�r�7"m��BLP�=���)h�@O�}�.�5�\�qf?����ޙ�J{�� � !;�SK�׎{����Ud�c���H�G#�<�`k�!_[?��}=�@K'���;��B�_�3�c�D�
;h\���y���>ryf�VF��?�Z�a�J�(�c��,��Z�O�sm)6���]�guj�z��OG!q������{#͑6�!$0�2�6Q�щP�*�Y��|�d�rFP�I�ފw�l�����I:�K3���(�?V_��P�k�~k�V�O�>��� "S����՛4H@�O6�i�R�N����" ]/Z��z�*�*ŒhJUO���?Ŭ�&'I�u-������#m�2������e�OS%AB:��]Yok-Zd8>���矔���L�NW*�D�LN�����X�N��v�"a&�m��SG;!#Mq�Ь�#鸄�T �� ���ҕ
�K[�5���F��<��t��3z�1���@Y���r���.����*2g��Y�jlB�����oN%>'��lb�jc�1�҉N@�j�EÊ�4X���[��Y5(�K˝ɳi�ٴxW���;k&��S���M��Q̈<Pt�G�ë�z�r��$;��Z$y���w	673S8Qi�-�o�^�^�ˁ�ˆa�:�@Bd�\w8����U�n+]�|&��@��S�ef��u�R:�&Ȯc_Ql��<�u�u��Cf����'�����P�����Nb�(r��=��8��|t"���W&'��s=����;Kg���@.<�M�B�M>�5lj�(���T�MxǮ�;Ш�~6@���f��@��)��c/#@9��lf�|����n�/�݌*G��*��hc����ξ�y첌��,q-��6[��a��Ih��[��>X�*&���(Xbk����Z��\6C�-|��,/dFF-NE�l�m�u�#G���CS�5�<FGU ���!O�B��Kmt��~FI]+����UD���f�S4�v�<��6.^X�Z�}�~�v�DnQ�>��|�!����+���53��7]�f+��ok7ǵ4�^���y�)�]�Y��^�=����d%�<#<�qk!�0����i2Ghx�o���0��L2�[�[�0d���Ə����z뉓��|UI��W{H�6�{�$�.���{�)A�>?�z�����?��qT헷)h���CH5<ǅvhége�*m���ϩ���������u���`��<������/��"X5it��sjA�[��MK%c%j޳�ǈuq	V�F��l��Pw��i@en���L�<�dɂ&��hGoZ���X+Z����UK�J���Dy�<r�H�����i�f���g#kQVķU�LdG�����b�P�M�:ӧgW��&�{�l)h^���6N�[;��<��E|����T��'�e�cS�
z]f����u>r��RO�vE߉\x����O2�+Њ�n���z�@ֿ�xUĵo�uj�`�ۦ]�~���\犘���!h��4�N5p��%ĬU?0���9 A:>��9̩55���D�V׵�H��2��J|��CZt:XL����4@�"�_�č8e���68l��� �+Ƹ�Y,�pcd�-�m��貣s��&bt�]ao&a�$M}��7錡 �nN_:���?��$���wtK]����D�o٦����� O�$}ǯ��wx��t�ɕ��4�N:�1�pTBf�*}���Y�m�蜔�DKA�۴��JF@G�����0��7`��)`�(vp�����s���e�!�w�,�]�����q� �T?�JA��c�������=ғ��W�J�K�!D�_��&Ž6��#y��,����Ē�:}��No>�a=���b)��޶)3�V�}���s�yE�Y�&���)	Hƣ+�$;x���z�J( ��@~2(�K�xC?�O ���!��P�k2���(ohq���2Nv,�6�<�N=��-��z�Q�>���}/�!T��y�N!���"ͷ����!��#U��#�9;����s�"=||c&(z�!ڗ�7��B�S�RfG}㚚�k�^
)�2�K�(/��QX[�>?��ע�#d[��m�Q�>}���HZ�"�ʟ0��5�D;y���2�¿B2�F�#�J9]�u���C���9Ru�/U���\��M��	\��㑝���h8 \őU/�"�C�|Y��ŉTr��/�m��T����k��7f������1���v��|��*�Ÿ��o�B|�J���Q˚�<��p�U��]+T]��31��B�~�}���\���ip	a$6��	��z\_�GJ���?d�F)CGǜb:I� 7Q<m넃`NE�Z�2.�x�����]��_E��b�H�%2T4��o�;a^�qm�k�nJ4���pW�zۛ�A������d�S����u��u�摌��1��s&�B�Oڏ���/�d6C\V8�����"k���(�Gz�a�ɫ�O�<B Ȋ�x����W_T˕���Z�b<�(���(��2��aE��>���l<��$g�Y���xS��IG����T��������!�`$A���J�l�'�f��֢U�B���Њڱw���Bi�ȣ(0	i�e�.�:���f_�8��o�ᔭ�?�.�80f����7�	�ۊ��ebF������8F��B��M{���1X���A�1a ����5��ڽ�iG�Um��J�V[�%���d�S	�${����M�!��&ç�CR�m�mh����}�$X�iūB�oZ�0�
�R���cs!jA1���5ߘ!99�}�s�rD�r��p9����+/(ͤ2�8�r�+���n����ۨ�凁��`5и�lDD�C��a%�y�<���	���JE��d�sy��ծ�vv_��$v�;LM�ӵ�5�"��\ybUu�f�k ���G�k|ܦX�A>@�6�wb�� ٱ�%���%�T�+vb�Z�=*��Y��ᯄ�1&vӟ���i���'�(KIg��N�}x���u<�N۠IW�#E�xa�;O�$v|�:6D�s�#�
��Z���r���9���(��{�A�X'�5I-�2���{0�G ;��#�h ����PRV�YUF!x߳�o��F�?��a^>�FME�7�n�d]]s!@�N�{킯M��%
47_A\"]�[�\5�J����I�s���۷�tD�ۼ�s��AC��I�{D�N|���: j[�3�M�b��2Ù�CJ@�o�kwtՐ���L��I6�~�4�����lJ��
adT�4�^��M� ��ES��7c�͟��  ��9

4gb�иO�ܣ���
!hj�[��(��8�	��!�A}ri�11ý	�t�P7;�O]X��5 �x6�v�Cz���:l8ƊA�N����Ӝ�">E[�����|��9�uze�_�ǌ!�Z&kDϽ����#�Q.������?��l�FY!���~�"��|C:o�s���p��2���H(��$���P	ǌ��Z)hx���V���SA��W%
����I�:��m�}�IL��IO)#�6�f�;��V
j̑Sݑ��0r� |;]ˁBGA�.귳w�
 ]f��{,��s�C����Ū�v�6G��&����ͮ��3qMh|������fإ�U:-b�o褿c�<AN��h��n�^i6���jW��v�M;r2�
�n���*�񙲒����Ol-^vt��󰯾�q~���efh����w��?��8�,L��иt�jC"��^���`�v��݈j�̗��o&9��(ɤ�:�ۖ�c-����_S{�Q�0�x�KG/�_/��~(#�A�9O� ֬J�d:����=3
,���6��f�Q� '���Җ��R�������0�I�<�B�r�BU����([�^v%����MDIE����^;����F�o���C�C�	����?�IR"����_�y����O�l��aA`����S�v��y�1~:�o��h#�-�Ca*�H� nEU��Sgҩa�������~��� ��9W��� @E,G��v�G5^I��Y�9M�ڽ`��Ghۊ��
�L?O]�~񵜍k�n	��\�j*� �Y�䉄����|�{s)Wj��e��W��<y���R�0>�[�� Z��#�+�����GN:�2��Y�pm��r�}HP��z���nob�����8g;|}���7��vW��2��$n�a��5Eo���c���r�w��O��(���KӴ*�w�G�<�8o}�Θ��y�s����&�qK�?�ݑn�l�=���ж��PWW��#ɗ���9�\��k#������OF�ob��P7������ѓ͖�l���C�]A�J�q5zao�&�H%T�,8��%.~Kl�E���-?�����E�;8��y�#+�]����챩R0(�+VE'ͨ��m�{4w �hO2:��5DD�jRs{�g��3�f��"i����a�72�m�5͟�ШNv�67^�%�>�r�X˟1x)�z3�����Utj��0��S�"��e݅��h,,�:�!Qj�Ԃ�����^\�B�L���-Ny�k�Z�'�DW��2�Y��/��a�y-�08�$C�u�Ɇ����R��]kh�\O�TUiSz��ߔ��FX�U�H�or����Th`ȃ�^�^H<���9w���c�����=��4i��h 4�Ay���F�iM4����I�#����ե�,g��?�[��h��jv[d~�Sg����U�xw���o8��@I,�ޜ7�M8�h�]@�|t��
��~�P���]Z��Cp���mP����U�I��{��-���,�ϗX[~���V�������|9�,8��ZU7꣐�mވ=�%+��2���q�࠹q^�d�Y�ǁ@6 ��gL�,�ύ�4zx ����f�2a}�x�0�2Dq�(��[� SO��/�`�/��r�/ȍ�~�А#�d�b��!{�,z(�yB�3QE�=VI~ñ���M�g�
>�ʴ!~.+��d>��P��@Ry�HTA��1���C6�D֭{(M�m-�A����|6���z��!ؗ�����>놈v�X��L�k�����L"o������"I�ݗ���(��܈��\X����8; ��P�/=BNtÒ�I�V�.F���[���9~�v���j��OO	�BDk#�X���؊�ގ��w�d$��/	�HW`��y�Tc�P
��$K��p��(��ٓ�j�
�	sWK��C��������|T��{��'F��9����XO��S8��)?�Q+�o)� g6�wk9}w��^1b�KO*��d#0ʥznx�Ѫ�u������ɑ�,��h�Y�c���.����tL���ח��"��{���~�^��&>��4�- ������KsG�r��^�$��~v�$/Ǻ��b~�,�d]�0b������I	%�9Q��~bˀ>�z��;m�����d&^�;��MHgh|x�,I0s��W�_��`�bh�'V���w]6|�bnc��qX�UQ�-��
fb��%���zy��E_j����1��� ��Kzύ��w���9�R��'��u�Y(-�AC ~�����P/0;<H�K(�m��6��%�F���)b�M��Ý��4�7��|_�"X���V���Z�ƞI�y*XA�&B�?P��6%��R���I�R�Vg�����yr��(�?����xR���>�C!)|�[.���#�QPd(Oh��E�X�=P�"<#�P]U)_r��.@���p���8W�t�7��iM	p�f����:m����	���.v��fs��Y�6�>��s?��p[&̧b���ҍL����p:�e�J�?F=����C׽����,1`-��K5�����bˮ
�g�{���N����D#�
r�	�7#୉ž!EM�(�J8ȃ~����RIO���6�X�#��k�5!f�?(�5HЬ����\u ��|C�e�h�ilJ�����U���F :2�9?�����qEz���S/ce�u��,��C���v2r����QA���M�ʉ$�Z�nHU�Cz�����dؒ܌�87Ժ<w3zi�t��G�<w�$�n��I,���1
͑�m������Dю!��|V\�?
�̙��0.�
c�OC䚆�3$�%�"�{�ȣ��&If,[��&Si�[)^C��N/sdd%�q���Q�.m�"��b�n�+�A�@���aч�l�Q`=�~v
'��o�!{����;B�Hj����甁��7
O�*?펤�}H~%��@���H��9')q�|�z^җ�J�1�?`�e}��IMa����aB~�����۞���!n�8"mCxz>��Ɍe�%$f��G����W�{h�M����=��L߫ T�)]��=��y��:ڎ:��e$�k�E3���y����)z�>o����^g�Z�+�e�S�,Ev��r�����&p!��À��PK�C���ƌ�q�:���zG�5��*�2��iW�3'�m�7��J��eѫw��z݂�%oQj�� �i'Q��8�LC���B����})/��g[��K���j�<�󃑐�O��v@�V��/olLV�v�7�����FH�+\2�Gf�:רa�C��B�Jf���Q����}����F�U�XL�~�oPv{�f	/j�)i�����ӣepEB�u���QE�4*A��z��ܻA/b7I0����Ϩ	mE��ޞM}�~��e�9P����6Zh�%�]���M|f�џ��d�����:�A��&h��0~�`�k<��������i�@�2��~������Ӈ&H>I2j�&��f2�B!p���3��S%�^���=3_1oMM�;
A���o�4{"�|�ie[���({�#�.I�^(�M�b����¡�Sfj0TPʪM�"��[m
�a�h����V�k*���J�6��^�S	��酞n����45V#��)�ֲ���ʥ���@O���.�@�_�$�̺R4��\��?�?�OK�X}Š��F-���Nb#����]۝)\�U���c���b3�4!���`�[P�R��EU���9������>�s�bs���MjqW�rT+����܄//С�'-z"��۰�����h8G����O�]�s�����V�����2�9) T�}ЁQo��`|��O�+�hXwi�9���V��=[�DƪOD���X5Am���f0M��LN�Ϳ����b�"R���?�sP�J%r2�!z���|̎��{��R�����H�RԊCC�1��si��rR'�R��9{����oE�g�	�%��Q�-��Y�K=n�����UE����0G{-����P�z�ׇ ��;[��	��j�Lُs�=�c�k!�#g��◵�x)"~�7����QkuFʅ�%oF|��#��%
��;�F1d:*˸,�|R��d'�V
D��o�c��N��;���`�K��~|/V���SN�S֎��H�����'�%�SЎd�K����;��?�rɁ����i�C��Z���Xn#<��=�-B��$S�>MaR	PW���F�N��R��?�N毛��X?r��%��~��y�_����s�Y��W�O\F�}Z=d��D�T+��Pv�<�|����,�ޗ������
Z��>$�i;:�B���@~+�6Zb�Ai3&,V@��q]3��%�оJ�t�#±/3�9�y]J��χ,r6󁽀t
��t'k�5���t���(�$�e�aݏ�saX~�Bgh�&�A������7u��R���{˛��'m������D�m �	qCSu SEj��y�S�D�1-�mﭪ`w]]�wU�윣0P�(bV01+W<	��#|)�J�ٓ,���������V�$�I읢�}�ŋ���:���T� �2�h����sd2'�#e(��!Eu^.�x2&2�;������*�8�&�HU�}�����f�>��gl�:2��vL��ES�>ͩ߬�!V�l�t֯�>9S{#��Ρ�f[����XM!��@���m�z2
���kIK�p�����3U���Z%���e���C��"�%�A�3C�D%��o�S{�Kcp��ݍjIk��7�*a� �QGԶ'Ʊ;̯��i�����qWvK���Q���t,!r������QD��N��?�c^�׉�F�ƚi[���7R%G�B�2���N�ˑ:�M��1 7oz�?����E�^.���`8��Cc����u ��؉OQ�E_�ٔd�ݳ�v���4+͸ϩ�Z���	(S6�� ���*7k&`J,��Vm75b������1��z���b<^��γO풜��>�z����>�U�X�8�^0��R���#�^p���-�r�|L<P^��kz5k��f�i~f�g�lo��B�V�@%�T�?lj d {[ K��|Ո`p�v�\�S�#P���}������"tA\�R:x�2��ޞ�^���!ߛ��!A5S�
O�
"��2�O6@�ꩶ?Gt�Z��.<��\Ra��1�Px�[�V��D�D����g4l�z��1��h
������J��N��)CeNT�o��$t!��Ϛ.��7��<Plw૝:-�Ȃs,9SNJnz%��;����d'�)`�:�y��i�y����1�K Z�v�x��&D���Jl��o`�*Q��q�.���BP��V��g%�G��P���쐋X��N�db�0�O6M�� ��wS3�G�W�� �����r��Q�_��	R�����/�io�¨`�xlw�rԢ2��f(
Y�=�x�u��v|�۲�����z·gGI!�y�����"n�=��:ͯ^�� ��=N�ؤ{N2-�;����'����x��9�dmM���c��%�v1��נ�E~-��F}�@ �X���*�o���w�m�.�[vļWEl��G+��`���1й����"�:������%�S���t���E�s�=��J�Ϯʱ��Rؿ��e_Hɗ����prV����?������	ˍ���+��s�G��P�y��'�r	����I�=,�J�d�g$Mz$6o��y���V���]��\�&}wZ	���^�T|�̟w����pc�����/N��s�f�����(FJo8L�ا�Q�1Q���&Zo~�|h����p�6�/-ȏ@���c.F-f�=?P�߆d84�G>��k\�<%(��ud�~98#���d�aU����bdF-�йJ;�a���U�7}(���x�V��U�����v%͗F�$m�
 $ E���$���
�9�+����d1�����{�|ʈůúN�}�����Xw��V�����ӿ�JmwKT%$e�ȹK�-�Tm���/5��^�M�����@�ܸ�v��+��t��:���A�3mZ�sk	�)�s�0�/�`�a�:N/{��lVY�\xp�lWK��K$�[��x|�N��X|�RHX/MQ�P��	�h�r]1�9�0� 2��.k���t)t�S�}-��a�,�|�"t�t=NE�ϴ{��$�m�$��~����W>��Vh���d>A�K���CPa��P�$"oi�����Q`X&w��] ɐ�C�ju�u	�mg�[1�V�T���!H���9�IQ��)xC��MOL�fY�j��U�X��Iy^PL���k���>�A�9f�@Wy�+��5���r�wcìu��2�V8-� Q���3���0|������szX�h�)��
	�������ٖ�8�`�H��j5�zP9�q ���n�5h�ǎM�6:w���4�|&4T�zP٢`Z0d��քQmDYP� eȿـ��t{��Ԁ7M�l����e��Ӽ7^L��,�*���a/3�H%`�G)-�z�!��"��+�v���%���R�pcH)i�1+.��R#&׋�Qn���E�ϩ����%��?��~7*4�w���	+�al�Y-��*��)13w����U�Q��T15%U��kI ��#�4Θ_�-*e�$����>0�{���8�Z~90��H|j=�[K���M��sggJ<?@1�$@doQ��mn��N�9��7�׿��
�,Ϟp������Fi�/iY�vr�_��_����DW;�$fnN�bJb6ԡ���4�U�����C*�[OO��	Z ���[�T^�A�\�@�*�悛d�A���je�"?�W-�p�RF�À\��CfH�d/������t�.����l7!k��f�"�%������*3䧱^������Q�W���o��l���v
�]�-X�%}�\�#0FK���ֱ������]0βY*=���Z��I���L���m�u���`[�k]C�-V�"�&L�H�N�c7rt5�`��u-���Ƭ?��q�Ҕ�Q��E"�/�O��1pa�jY87cip4@���-������?_��+X�JH��6ԟ�ό.w�'o���/o�4YרS$�A!`�Dڦ��	�x�if�Y�/b��@E3���k��a5�<�~+�4��{�)=yg���H8�o`'j��~u������y���I6��]TQ"@�Z��'nUڡƉɾ$Kʸ����&�
T}ah�]�MJ�YP_x�L7�L�(�N�S���"�e����q�����Swq��r!��������]��b�mW�W4�1~]�����S���CH���@��_�I��Avv��oʈ3ŷ�\�Gs���@�����fpװ и&��#2����%�d��Ջl�xX�q�����a;�����@����̐�j�{h�<��,�*�����W��z_��A��Q�L�=�YU:��o��I
�0�F��h���q�6�Ȩն�.��k���� �GUSQ-�O�J�-��ϳ�M�Ƞ��(�����	%<�#4��73K<���������5�8�ӄBI�H���;����*��O7�<�j�y3�����tC���}�ƻ��5����lf�N(��&f�^ s��j��&�	�q�Y�����QI~��GU�U�wC^�MM���r����f��dE�sQ�u:�P	�E*x��l�.�w��L(R�a�XWv�~�֫kM�җ�{ W��H��'L����Q�?�Z�6ik�i�&I�7�.�L�)ٱm�h,䤒UZi%;d�vC��;K�M�$�Ce��@�48yY�����S��v��1@��p�~�
]K� qz_zVh+8��F�ę3����_��Y�xi>1��[0�\�P��
j�@y^��0�E�Pyf��t��n\�lwU����5���Y7���2Fo���7D���^a o��f��Y�d�q,H�W�E@	��h����s��T�e��xb6��v���OIЩ��������z�˒��Ø��Ɇ2�:8��PK��G:��Id�W-�>�����QЄJ�??�Z[�񼈧�X�@V�Q�V��Lp.C	�Bp�1��t03����ӧ�{Y:]�Q_uҶE��x�&j^�!纺�W� 
��
�r�C�ۖ�-��g� Jқ�K��lf��T�I�����O�L���DP�@B�wyE�s�62�����#2�����[��6����l��X��,i��ݰ���4}jmǫi�y*&�TY `����,�ZO�Rz^�m���磸��;ʬ�Kނ��W�+�
ů����y$3��%|�J^�7����>	��^�\%Ÿ,h���bD����ۏ�
.%��$c�L`�Zn�1$�{��73#Y^����U�p���j9�"�q�ӳ�Qc���H>�,
�+�����#�u�Ь��%+��o��0�>c���꛶�c��,��Rpz�
Znz���_���u+�CL��X��\!��*;��=.��eeB�Ov+=��=�����i�>x�d��*g�;rZ��;�v�o�I,���t�- ��+��/]�x��Qy}do�,t9��l���R(�8�H)o��.ڜ ��.K�����}�>>���cz��YԊ-2����t��C���MA,zH��43�˭���A/xUn~�������W�E2u��B\vξ�\Y7����s� ˂��
�-���\i��p}�s=]��k;�T��oT�z� l�`	jZ1����X ��e���Rfę԰���P:���?��[��I�ψ�
���5�g�M��C-�+����O���ɣ�O�UA����1�
�t<�L�N��ˋ��tdx�@h8�Z���x>E=��d�7�cTSh��|��>����F�J�OX�%b\����v8kh���"���G�9�}��<��b��Y��LTE��3�w\�P���r�#��Y� ��c#�/��0�'o�1~���Z�.qw�&��o�ӏa��z��Ǔ]_�����?('A5�5&��m�p�KN�c	��4�Umy~�ʩ�e�{Օ�|��r��@��qe��ԗxPa�})0<�g�=_�>�Jٽ5����^)�X1�aޒِ���q��6�,|��!�7T;��k�aɣ�͙YU���6p�Z�­hp�v�0��9J�9���'а	� ���s囂p�ӯJ��QN��gٻ�6H����]}��'O�-��	����*�5���n�U�Rf�ݞ]+p�#|�bͥO�/����^���Ћ�Y�����-3�m���ȴ@�b�?B�n2<]K2w�wQ���}��	�G&/��E?p��A|��;��I�;���yo�3�+����4��6q5�y~�!��)>�W#儮��c�����b�3�)E�/J��ל�1�
38_y��E�s����*�z�W��Ӫ{Mr$%��F�K9(�oч�5��u��IL)���'���oh(�;A�Z]�������|W�U7�l�u̻��v�y�ȊXm;m��dcNH)"Il�G � �7t%�+q�}�Ǧ��j�0ע�����~Vx|}��m�@D��R�J0��`켖�}���%o����/�|q;��߄Qww��0�@	_�@����E�[)�>�g����-`��W�h�r�D�X��K޽���p[)�P ڙl���
2'�$�v fܸ�b��v&�5�&b�|�gz�2��5C!Ț����>����'���C4xϊ�!7�C�ԕ7��Iu|1/����<g��Y�݋n��^���Xհ��'�K�fk�t����^r��֟�n�l��B	�d2��>J¯�/S���,�ޣPF�G����ٱ�~G�#��g�� P��4��r��n�i�	�K�gz�/��5I3�Y�N�&.J�%`s���;l�m%��m��7vm���ɗȖ]*��5poj8���_qu�G��00��8��J�+��Zݸ@ ���'�����p�8��P�CH̀F#�99�� �Ka���Ʀ�;K;���u_�4��]��7:r��D��b�&s��h���"�w�.��<��5��7h��k�F[7�o^D9uJ�~z���Ax~�k|cA�X�Pv��%���)��X���J]�f��Ğ���g��F[N�5�n�����S��\�ٌ�GC�M!W��xs�����H��Q����H���cV.��V���J�m�y"j��9�YC�`7���:Ȋ?�����z�[ݸ!���2o3�+�F��v�7���H�os�O(�a�\���@7���l.
�̎�AU�gP>�	�xj�2E��,]/y誣���,{ DQ�+NaQ���C�W4VqB]�"m���r]g�?{!d�/��B��'��	~N��
 Ò�r	�^��r��9�r����'k6�Sr˯���O�IhFm�,X�B��t�������M��R\�%�<k���0�Ƶ�7_�B+�S�aIk���_�V��	�:�F1"/������+�ڪ�O��r�;�b�O��1���B+wY��]��U�3���UN�$���Vs� %�	�I��	;n�L:v�����]t�iX���~x�%d�;�A�@J��{q�\R��I>�{ts��P`��^�w�jc��m���M� 7�G�D�=B�=�?��<d��۲#�9�{~J}Wy���_���]ƒ�����$�'��UC�=ڪ5�V�WЩ��?v���O��/8s�"	����5c��H�s7R��u_W�c�G�k����B���i1_4� ����;�?,�!��;C6G��7�������]uBnM��BJ���BtR1�6����y#%�y%lYzH��qd��2�a/?@�;vEd���z��E�U�p�]dt>s�@0 
t`#�O�-����C���N�%�ӎ	�<�"G�Ĵ<2���-�ܤ8����cV�v��N&h�̬�ˆ���Z� ��LE�A�Ih�1T\nf��y �5u��+�X|�@��g������J��(�Z�d"��ޮ��a����IXLc���Y���*@eU^���1v���.��7�x�g)|}��,�+-MX�{�C�ʶ��c����p�+1�R��G#z���i[��S�9�Y䓍	R�7���j (fd��f�'���{�$ !�]t�:YoX��D���e�**���ş:E� GE9o���iBX� �)+- ml^�q���Z4iH��I�f��w �6�{"�P#W��K��W8�g��<[���fv{����цHl��4��"h}�[�Y�Y:���-��B}��<l`'�H�3��TE�-&���c��=66 �=���������b���i{:�%�kV�ӻ:ΧU&*TK���rx��(7��xNi���mQ#�S~����ܤ� ;����F��W`W2��a&y�������YQB��S�mr���y���F�k���w��X��(~�;�d�h��l_�~_�)_'���0�ҍ���k���^b�T���^n���1��ޣHC}ݨ�UG����2��>�f"�"��D
�9���bK��3ܱMF��m���:��iH�Y-2L�������C{E�E@��r�A�$�|��IJMhp�di��6@����a��?�}pl�2v� �A��؜<Ԅi$S2��N`�%�9���GI��Ɉ��S\�aU�hm�S�D1���j��)�d��A��̪F�9����4�_�?��4�eB,�<�#,<Cf�0_�m?"!ػ]�'O<h��']�u&��j���ɒ�B��~�d0.
+���g�&52G��|���1���!���c�˓6+Qp�ο�l�*��Y���I`�x�TQ=!V�ٕWI�^��m֒�K���_��uY9��O՘���.��u_I4��/W���[�t�m#��N�ߜq)>D�2�D�|�}�CBǟ�
>x�	n	�P�~������D~�{"X�<R縍̟�Tw?]��t;��]"(�֍����j��}Q4i,o��KY�9�-�f-z9�����R�U��<?w�����.3 ��P:<�����-\��7��o�WQ���vj����]}���zM@�˸h��,i��y3�A��|�o�	����ȭuKO��
�$�4D!GT"��G�����^"�i��D��@=͜� (�7�V����/�N��FkzSy̘��o�Bxn���'߮�5N�/}a_�F\^e[��k1z�� ����ި?�Ar��]�3:�����B�vi�5�!P���"[�s~��stS:-$l��؉�!���y��'o��c�x%���[�^9�@����*�]�rO�̸�NT8��C!���׬��"0�/��99
�ػ���C�^��֋Л��sݷ��a�����[�y`W��?Z����>�d8�*Tq+)��6�}�2!�kEY���2��k��ɋCT
�u�;��E����xc���zhJs%-k�\��墱���ȹ�n�MqvR�E:���*�x��"(۶k`��}��#��y�\mrw1�\O�WX����	M����-8s����$BP�W�!C=��$ײ6�e��p
I�����oA��PXC.g� A�i�'�͹�vA�Ls��\��P�d�5掴{Y�Q��U��͡�ȃ	��sCx5rOZ/�bd��!�̈(9I�4r̲�#/���G�ž&\��d�q�+�>�%e5�hB���	Y�����_)���P���_���7�E6h��{;���	�� t ����Y`ː�_��.Z���� ];�%�{�����<^1�}�\כ�k��9U�A��Ǭv�������?�#��K�˾��h5���-.�d��(��~05f���c%���ocr���t���Do:gfm���Q�ܣ��+���ٲ�gCF�|ID�%Z��O)E2�� ���G��[�����)k���!�����b����6�k���FR�ǫ�QR� ��� }����|�%�]�M>`=!t>��|��Ft�u�H�c��lY�(LtT7��K�=]T�L��*I*ֽ��&K~��D�S�|�!����2��j���2,��t��}[�����nn�	�٘�=��x/ �\�qs`6kC�X�y)d[���u���29��4�z����NTb�R_��.��:��J#�9����~�@��%P�%��g�]RY�]H1��e7aU;�s�&�[��ۭ,�s��똯J�1���#H�ɧG|ne<Tőᷭ{��"H��ʯ������i��,l
5�}6�_����'�|;cvҢ7I�3Grӯ;�E��j�O�<g�,�^���l���5_�o�w�����@g?�[^����Z��
�/,ß��%�mI(��d��9�����~��8F�����w<z�.�5�`+5+J�C6Mrk�vֶ���r6و$р����ާ.���F����8g���%���a� ��= {����Q+/A�A���ɪ�ځ|3������K��ֽ�����ġ��a����ɂ��$�̟s�����j{!I@G�ۅl&]E�m4�%X����%_ξ�$~̀�����L�^�3��Zfd�E�=�k�7��3���T�#2�#��7?���<�����M��Ίp���g�X(��ɘ�>J������&�~p/�j���'�	����/�)��S�*�ϵ��8�ە�ϟ�UkD=�E�N������Ð�4p��J�D�w6h�v��թ,ƴI�Āآ�ܞm�g �]d���lN`^��A�x��UL]r�\�Pq�����+4���J���~�L��B��q�Ur��I�5��"�}��Nv�u����/�bDT�6�Lx�6Z�Yh��b8�eaZ|Ԗq��,�Y���O�g��c�۠�:H�w|(�tS��ٺ���67T�Sǆ%d%j��g�-:�Z�-O��f}n6�Ћ=]wx��i\g5��d�Y��;2kb���>������nc��/wj&���W^K��<=G	��*01/?]���BeAx���%#���ڷ�~ڦtgM��l\�@�yM��{�=ʷ�_D3�?�\��9h�LFP;��Q:ǎ�U~%��p��J9��[�����wY� k$NW�|a쁭���&��Vn6H�Æ�\��`b\ú�ҥ"�Y�3���IN�eҧ�kz����}OD�����v�ns��jg��������F6*�ݱlQ�t�8�MbfU
�L�,Gj�NΦ�;�z���$���̱�k���y<�Hz�|^ڃ�|��w��hy��E0�Ӂ�3ޠ�M�������-F�j;ZB|�h�y�����ʝ�r�ha^��ו��h���Y}�'��h��L���T�OBX�@��ٱ�Sg�OH���re��O�{�E����(��ꪐ���ȳ�Q%5�;�N.�K��A�6��H�U%��75�����@\�/�g�c��d~���  ӭiR��"�b<<Q��Wl��Sϒ�&_56�O<EJj̀��㓛-|��A'�d�A;�Bv0���?�XЀ�똴��d�1��F�����v�a����߳/rᰏ���Av�n���A��Bˡ�ôz�Cͽ&0p���:�6�p{��{]T��9�:�.w��Ө���B�L�
~�V"��D}������z�m�[�r 5lȻ'�1�%���_)�yG}�߽�޸���-c�X�q�Z�-�O�>�
����)l�;���GǱ���Z���9�C�gk|��4����X��wY;ɣ������@��k/l(�Ð����eN�N4�7��9���<�ꮗb�B�<��7ʯ���h�ˆAd:U�8H)�'���0�Zz�J	��k���4:	�b� r
�+��h6�$�0���Rς4�#�m=qz .��j���1W=àPt?M'�]acw���>b���tG�����kw��m1^*R�M�6�ϰ�����ٹ�����p��Q���FkH�v5��e׀�@�<4DBx^���%���Z)�p��Y�m���!3�!��^�aԵ^%5hW|ˬ(HeH�a�>v��J5-��-n1����:B�k��V�kͧ]?~s�$��n��"5e��a���� B�f�g�+��F[�8�?⢉4�O�e}t�G����B�� �K����4Q���X����@�(E~\$�W^1���U������|��!���-��G󫹩�v�]�u�֝R��8\��3ln�MȚ�٣�3m�<F|	AŢ�Muwjj-�� ��0Jk�gheO)� =�yY�B1@>)�ч|�j�ޯr�N����	WpD�CzS��֫�]m��\�}�/ƹ���Mp?��LU�oe���[�����Kݦl�
��)�z= Pǔ\�5��b��-�?l����MeAbٯ!X��]��6��&�NM �J.+-hR��%֒9h|%:��:F<`��&Ҥ�@ ;�&��{^ZM��Z��v�,Kq�������3<�vS���<uSl��(.4����}�8���I��,��|�=p}}��EdE����3ub��f����X�n��p������?��/�+Y�GE6�q큞�d-�vمk���5����cկ��?�y&�q?e�U����&��,�J^X*���,k��g��Yf�뤕9����emo���@+B�4N9�<!�	��H�H�l˶2����������8N2n2��&�0��Z]���s��,*�H�۶Đ4]ߙ�����go�4a�K���:b���W6`e��qJZ�lܣ�x�����~��蔛w�l�l�G�2���t���P� m
���$J�'��,-=^��[�WL�ݹ'���z]��UW��
��� h����`ii{��[,it���B��\H���H��z"B*}���$T1�X?��0=���:I�̗�����Dx3~uNh�xz�Ce��)]�>W?�IM���7V�[n�ɐt}2F��b�QS�Y?�e��f�;֌�j4�
Ҭ.����6><��lH(�߲�Q����q<;1C6,�gI]zߊ��l�>��Ӏ/�L+۠���7azQ*�aK8,~�{L�*�.�YѦ�ȣ��G�D���6��t��[��M��R�=��n>�Y��-z*Uĳ�p�+�qL+u����gz~���+{� ��$}E�s�i�<�],WהE�^��3Ci�d�o�.�@���v(d��S���U7�Z��'�Rp
c��P,[�\7��h��xx��(�H����)VB�t���
/D
�A����渐e9�7R�_.pTH]f�� 'n#~&����7�NCY_�0��6x9=� S�.ɢ������O�����A ,�m��De���9�P6zW�k_,}ϒ���:�'yP`K�����yAcj5%Z��5�-o���o��(%��	8j(2�餧a:2���B��ŃO�F18h �]�AH�eYԋ�)N'���y�/؜�qCsB�ri�'v�-;ϋ�,��5t(�U:����؇}��y灨���r{s���?�R^�vχ�ؔ�8Q�_�n�8|���W �Ce@}��X�㺱pF��I6{� z�3���ِm\F�{ϳη�9u����x�jc~��~���O�R�AA�ՈZ� �-���N8���bms1H�� ��D�"xmvj���,�{'���2ᙵ\��D �&�`����,m<��o�QG(:;�%�}5?���:c�6�VC`���q�9�'5��r����N������࠭u{_h����pS�{56䅰!c��Y���H�h�v�����)e���K�1��vGԿogx�2��X���U	Bޞ*b�	�����'�j��Q����q�oG�m��Z��KV�n��KK��v����Lu6\�B7��mt�0���ϥWk��=�e(��ᐭB0[v�P��8{	,��[>?���ظ�xl�=E�h!%��0d��z$�������.'ʹ����d��	Q�˙N�ױt��JJ(7<��ʠ"-�Ywh���,	�&�A�~<vΛ��F�߳� ����]>�R<|�g�F�J�h�<DF�7n��`C"=;L���n*�')&x��v����P^)�`H���H�T9��Ak��sI����]v��i%s9X?�1�I���c�~f�r!�s�1L�'%���5��{����o>���7�:�ٱ8LR�����
Q��#k�w��=�I)t�+F~�A��{g�|6��eօ����0p%�}kי^��Z�.~3���a޿>l�v�V�(�'4�}BrC�����@����E?��|�\s8.�	����`��_7Z�c�z��V^�;��<�TG�v�W��|�ڴ���w�����[D%w��E�7�K"R�n.�޿*Z��:�k#4i*[��.x��7:@�YJ`�����b���(Ϛ�f��e���������<���T[���^��E��,�T�3)W��|B�>��q��%x�L "�%a�=x���k���P A�֙6�a��U�`5u�n��޺"�i�\�Bl�9�.G#�P���=�4x'`.Y�h��m�c�'�<2��]�����#���%���;��G@Ϣ��b@;�K>4��2w@s:m���?�jzn�oq��t��1�U����>�R+����)����iϙMe@b�Hͽ؊e�	��\z��;�l<5V��- �fs�k�m�a��Ȃ�޹�1�#�36����!e~���"{PE�sWY`k���A�@n�d��"�NZ����сA�I$9����kF��mt}����yc��P�zᔫ����>�"�?WYo�o���\F�	J�p�5�}6��67����b��N��d)W�yʔ)�E���^*w��}�Q�aH��)�w�I}�����F�(�ق�J ���b�{x(������׻h�;B�Z��b�pP�7��_?ֹ<�c�iÇ�x W�W>�;K������G���fDF��`Jʧ���n1/9����#+� ATS|��$xߖʢFd �I�`C�!M�O���I�X��G<:v�ݶ7�
�Q���߾�q��?1ҷz8e��^�צ��ۤ6�Ex[�7E\�j��Ow+V}�Wv�E�����58^���o��K��1�!H�t+Pf�5�`T֭�B�:K�����z-V3�J�) C���i��si�
/E�.�x~*_6���$K���Qc�%슠��=x��_,+�@�cW�1ޡ���۳$���X�bN��gy@ E��tUzZ������`������9��q�0����> >�3�Q�a��T���݃8�M�tIDgO�J�8qu��a�b[���^s74�ۧ�+��S��=�뻀��p� ��Κ��X'�M`���LH��ٹ/�!B,��81>�/��:�H+=�d��V�5�V�`l��D�%��4$��@��ǅN��<�m>H��<�}��:`�/ ��ہ�R�Г&� ��
9���TX1����0�W�Q��9�z]�ɡ����o�}�}�צ�KI�JE�	�INa<���/B�Ϋ�C�t
\�l|��3�����,`��W5S`��i@5{V���=�0���8�F�$�i���ڒ�S&�-���D��/�h��1s�G�
%� ���O��xq+�o�� �o�'y�T�^��n��@�Q��o��TP�q�a�5ԯ59�i�\�-��F��6����r,���_�y.w�!4d:�P�wx��*�-��O��U	���H�[�1��7�5m�!�"S��^e��苖��<V� D��Wұ�ˢ�,)�o�/��[K1=[Q%�R�H�:K��3nO+2g��8�qo�����\�Wb��3�5RN��]5��aͷ�Q�t��.���Ծ/���ڗ�����r���ħ���nWB��ɼݚh<O4c'V��o?�A,U�L�洩�G�袿�U�@za�\���9�q:�
�N��4�y.��/�$8�i)j�=ry��?�B`k0��w�s긭�p�~�U��-eJn: ��� "���Q;����bu�@��u�2t���;YD@^4w�!Y�%�B\��t:������a�1�,��`�&�E�x޾E\�c�!R��+��@�]�?���[�|}6�-C�D�{n�p�=���fܧ��f�F�8d�=�~-����g�Qb���wTp�J�2f�V8OU7-�F x��л�ld���LЍ'M%E;[��Y��Ǩi�崑-}�8&�B�W�|c��~f��of�qj��/˱l7j�;���Ja i�%��A�X�_��ԧgO�?̆o����u�K\�A��Wnv�FV�'K�ɳi:�JsI��7&o,����k�[-䉄�۽��+~�$���Cl�X�����-�	�5�3��q���e���b�lZ-��Ak
���QET��rejD�^l��"���mGD��ӳ9����p�6ƹ��|�U�²kD����y���V�!7-b7�C ���l���p�YAjT�!T~�&��=�����Dr4[���ϐ�ϋ�8�6�� 	8ߒY#$��N��z��,_}�nM���)v��`&H�VcJ����"2m�1���t3�2H�>n Ł�O�ڷx��?�+!�W<���Dy|���W�u���ϑh��%U�j��*?�9���o[O�5݆�6�![�z���}\x޷��j���<������9�k�N>�D��=˼d��
"�2�汩o��ys�)�LO�p���<�=3�hj�
��! Q�a�,~�`��,�Sܹ"dt*���`����ɫ�˗�������̺�0���]B�y�A5g}_ u��vVɲ�	��V��g1s�����I�T"���!M��y���Gq�������g/22��=�����5�?=�V0�E['�t��"j�!�_���r��VuRC_����L�p��D�j�:�-�����X�� �܂-a�xi��,�4��M|�#�e������hj&�}`��  ��*�u���Eݶ*Ư�.��O�Z�Ʀ��ۋ��}X&s2z��Zݾ ��3u�2F~��9I��pZw�l@_�}���a�3�_�Y��^�%_o���$�OjɈ�f��
W`W�X��SLy]N�
�e�u���u�u���(��ŲO�K-� BKM'xq��z~��|Ax�
� X���ۘ~��u��a���2��y���$���'��$��6<�9���c�}��Qvp�b���	�>k)�toU�~�sl����h��	�����>QA�?��ŵC�gJ�����-�}t��&��HоS`;W��b�������[F�geF�����؂���L|�0k[�<V{�9�����y	�>�GzBɄ�C��"��kI�>(�z2Gz�e��$���lZhr�E"��leb��vtU$j��4�>{�ܓ2\����2��%�PpMnN����$��.G�>���/g�r�0��/%��k�Xa}��8�b�e�����ah˒8Qbr�K17+x�����#�f�0'z!eܤ��R7�?�FI�c��WO`��\	�ܜ�g���-�ɿ���益����0',\���P�Ʃ���G���'@�j�� ��-����wB�@L|����.��^2��hZ�/��s�[Th����BP{���3+#���v���g��j���/i��@U�B�ZT%�}Ƞ���u`���Q9��J�^*��d�Xqm��奕Ii���Zw�~�FE-��~�ɝ�*�K�	r����<��l�P���vhC�����2���^ۧ\z�m��Ie��r�&8�+�P�x���d�d���)ϝ�	��픑�f>�֞��+{�~��i�T*�e��/�Ӡf#~Z���w^��]�� ���`_�iJ7uNվ�Fnl�Vs+XM,%z*b'����z�m�Oc�����y�P�2��W�:'�G�������
缁����Jn�*[�0p"��"3�Gs�)OH�c�u�`-b��V�϶���}���^�-m�t�6��2�� �q�gI����Ne����e¶��d_)Ŧ_��G9�S�h���ө��g��Z�0eO�4dL��Rx���)��M�z�/�`L�^.[2�-��r(�N�����tqq� ~��1l4�� �� ��C��V���0$(1JD���6鑎�RNt�X�]5��kYII����x�'���wj������+c�#6�~F�~x����sj�?�LNϷC����O�H������J��Μ�2�'�/(���'A!˭�}(=#M�%j_d���s�G�Bg�Ԑ�{y�K�R��p����s���]�0��/_�Q;AIt�%ތ��W�l`����:���iBlA[S����.(�>���� �BS7�&���1�M�Z��8�:l?	,X����P8`���g5:�|"��6���wmqM5oÑ���`��-�T�@�A�_��j3܊QXL*�d%Q��(w�P�޻! ��_���VU�g~x�� ���t?����{$������J7�d>�ͯ���%*gIן�u�V�9��/����E��V����䥧�`��� �)|:�ޘ��q�����ע�k{�d�����;����91�ǐ�;�Sts�D�ε���c2�j�O���Oe�Q�"�W�3r��Z�m_��һJ9���R.�����գl�<�cDql0�s�x�#�b`�M�����l�S���W�"9��E��Q
;ғ�Q�u�ߓ+}�'΄���Z��֕���x�r'���*Z6�����G@h�݄Z�)���Z&�}P.�4r"�M:� f��E�[Y�aI�OU(H��g*�$G��eM������v�V��')Uo���*�wL�jKWs�Z�'��;��`fO�[$	�㙩�w_�Y�SpQ�t�3{�Ƞ�S"��C\tc&ڕ_��xiL	�G��D�g�m�NE��+���a�3�ߋH}��Oȗ��;J���,��IH{*�4�YI�$��J���E.�S7C�\����)z2�k��!� |�'��S��nV�db]���}�v7a���-"q�:�?�T�k޶>[��i���U�z������K�߃�����h��{�����$���*�[�%��	��s7�7bPP8~�-�=�l��ÀwB��pm΋���
���������<5��܅q��s�ftG�5�l�Q��_�9+�!_��3}s6¸��rZ�G�HO�Ŋ���p���ꗛ�jr>�W˥�i͕������x�t�h��p�<f�z�ܷjU�Nz��x��lq�U�,�ϮP����hCNBE�R�x�j�B��|�UC���i���#����'�Dzx�������������%!�)Eބj�?��_MG�ʀ�JQu��Z�� ��v���{�9��Eb�]��6^��(i���ȃ�9ץ:��4��]�-�-@��\Q��:Td"��5o-|>!�&2�=#R˳;B���8#��V7���0��1�)��q����H/��@OG�I>⼲��J[vA
e�^�BLQW�:U2��_���Ǎ��2�9�.�4fXIg���7��~K������9p=�:n|?E�݌�ib��K��=8�O7��F�ARF�_�"썌��ko[��G�謼`���Cك�0��{���`E�K�#i�,�N�,E�a�}V��kgo�"�I]Oqi����Cñ2 8�x���?�C�W�W�hF^�?%Z�_���V�Ϻ*�Ɨ7����
X���r?w��	�m;�*��ֲh~�ONV��ө��u_o��B�5����y0�1��Uw��lF�G�>ɕ�7�D��+jМ���֪�R�*c{&�]��f�KT��J*Nɻڃ���Z?��uJ_���(>��W�c��d^
HA��RƱ#?�&d��HZ�Tƌ.�z~N2i�H��g���j�G�_Y�����InE{\�'"Q]��XV?���N7Q�����ԡa���K�$��?����MS5E��/y:�y�{���s��e|ęo�Y�W�NEJ\�@^J��o?h�P��t����W$7��nȐ)U�c�|I��
6�;K�m��̨�sc%�s�Ƌ���,��}'���.��[=��΢c@G�R'.���?��=�ݷFR�@��{��@,�S�]iw��R�7��'��vi]�r�q��0�1�%�+g��e?��ۂ�t���2Y(�j��_�2U`�����õ���eh�_J8��)���{G:Z�ڛ�o�����l5�a�E,5WG@WZ��|�ퟎ�搣��/���û�Ӯ�C�.�q#^�^�&ADU�L�"���*M��ALR4ƣD�KjA�/s�ay��ʮW'v����VJ�Ѽ���g*c^Qz����L_o�>o�J�]�].����g06���ϮVh���a������o[�NW�~�|讘��/��X#�b�ju���;3ú���ŇC�j�iC������%v��g~�R���F��O]�s&Y�����i`�cZ�n8S�Q�_��zF�|�q��
pD�8;���dyN�y��p����
�.��Hi�x�mʤ����Dy%������wwTk��Fqs����_�n[!D*�0Ln]�����VU��w���/���#�6�p�1��wa�e9�@r�U��m�<i`x�X�v&�0tu�,g0m�5��� 6�!ʜ�zm���1��V�/ϛ��)�����dTK��J�5���oh����P��'���m���8����g��bߡh�I��{��r{	�+jZ�ҁw�Q\���U�h4�KY��_�W����	!�n��lF�M��R���
m,�au�h@�j�gMj����!	3i΁��� �)E3Nf�o�sp���(/_��2ꂲi��!�4/��e%M��*�ٲ�9���\��	2�I.�}�9�S�w���ᐬE+��O��mܫK�~�����G]7�O���z���&g��HU�_��Np�s�0w� =ZF�3e>);�^����ʗz��	��E��"S��K5�,A����JcU��������)U�~ �Ŷ��&���'PJ'��]F�0,��F6s�! ု��$MNn�����}��%�!���շ_C�U���ً��h����󺷥N��T$p6���\�)IXi��\��ֆ�J�^(U�U�7a`W�wv?n�~ӡ�5�x�H����!�?�\JCl��N/�)ўJ��W.s=3��fgF/��,xz���2�|k�b���}7��t�>�7�7$O�!���ع��W����߬32���5�>��g�_���zIx�e(2 +�.9�t�?���g��C���%�*��/ƣ�Yu�N����3%�Nc��Pf���3T��\��n8�Erm�G��'��:[�=ݙ�J��l����x�Ez4��=�K�`�.����x�c�-/��g��¢C�K�UY��EX��+X��>9��Wϴ��ϲ�Ӂ��@���-����{��qY�V�O�v��㌻���S��c�����m�u��@�F�(Y_�D�c�7��wz�{�,�Hͯ5�����Ќ��u�;�L֙��]���5����dw���X峗���>����������Ŧ
��r��X������H�������aב� �0�ݱb]9�i�;��%Y2y��y�P�6L[I.k}�Wx�*8�!x���u[��aq�He�HdS9]=���K�_�/PI��*�]����.��s���qU��z����:Y����ު:H2ͷ].H�w��� [F�D�T��)6��h��]2V��w����7S.�_5�L'���l����C?�^w���������r�[3A١����Y<�.�Ad�iW�oZ��̞�b��ؑ�]�_"]7��IЋ<3�|�(`Mz	ш��;!@״p.�D���U�Q�ǜ�tr��a�F`F��i����ҼP���a|D�������sQG
W���>��K�1��8HV�Eo�l���qTŭY6��J8�����n�pC}*v4� �p﫴�mR���s� ��  %�rT��`dfQ��D��*���j�9Q�LJ�� ª^�r�?.��YkXy��~�pu>�/�UQ�=��9��� �z��WO5ĭ�2�[W@���w6r��"��)��-��e*}��	��[���a'�b.='G81�d8xq���dU�^7��B7*g�S"FA��'�����K�o�XR$�s��S�����|�3{7|�0�[T:�!Y�}P1o.�ZU�k/ҙĄ#�f��%ǵ��l�����$cz�oi:mQ�\�B�f?���勚�|�P������e���̀�	��H��$�
��3s�&#o��e��ʅ�-@DС�\��q��н����B/����l����<�ՏN+�3Ο��ϻ�Յ��� �Sid۸z��dN�9�g�0߸���ҖE
���F�1c5L�w@��q�ޥ��$���T;UWB�06֊r�s;;�=��P+ǠVN�0����!-�D�F�>�'���#&u58z��0xG�h�}fb��ӥ��FH�j�w� f^YaN�H�9tS���E���;��-�ӯ!`�������̲��Ca��b�s�p�FȒ�C*qe���?��EA���}�M$�-�ԥ��$oed."aH��̅:\p�2�a��W��>_S�o��PŎ�W�����?<�.H'���T��u4�%M��� �SymJG�(�]RP���n��rl���yC�N��dvs|YjR�~�	JF����n�}�\xF�H�V`��誯��t�&�鱊��jJd��^E���JOcG�qU.�~:�i�S]eb�oB�Y��d�?�|�( eO>�핱��{{�<�b_������%��+2���v��.�+룁�K��~�]�� ����� ��jtv��MA�Hx�k��'��T�o�-&-�T�1��ʏl�l`d<���|���G((r�S�n�0�l����4�f�@����C'���ֳ���.,F��=��V���m|��)5�Q��t9�m����o��<u�0�#�/�w���(�1���Cy`�\���� �
C�Q�� ɳ��������j^	憗���l3_n�o�Ƚ[HU+��ON�Z��z!`ٝ-a�����N%r�Fc>�06�(Z���[n�}�B���D���[p�!�DK�iz���-&i��x�������<���U�����	y
��֚���F�:���]B�K�O>S�֐��E����ɖНb�2�)f���X�MB�Df�-�e�@��`b�O���1)����tʍDBe��Y�d��W;���@�-K��Du�1��0�uS"�W�y!��ܜܲ�4=�	��8v�_$-4z8J�D֮�ܦ̧ؖ:�W��a��Z
^����؅&w&n����c�S`�!�N�^t:�w�S3�	p&-�u���q���A��_��3���MP�8����b��a"+O(��Hݥ6�^��k��͉V='��
�J���-l�Y��8�s'�G�,Ia�6�h�8����a*�dH�\�����6y6&Q{���W�iB���56j[���Z�ʡ�5.@[�8\�H0�9ͻ)74�>�\ǹon�M�D�s��Ή�e0��4�#,Ҧ�1i�'2㒶��A �?��:���M�����7��N�͜$o��+����q��4��	�����2ZfN��;�
�X+���tm����!��t�:>���S��n%�5m��/����N �X����?G-d�_|a��V?q�q�ik��N1]���[)_C�@M�񤀳�ȯ��ԽF9��G�Y?~�cETg���}�אDrM,���ݕVÖV��|�_o	�VN��:���mך��5�4���)�`n���W"$ǀ@��i/ZÃ���6̟{�ˑ��F��}�YO�-�~����7�:�aHO!��?gq�3�npN(��-8Z�U��u?�K�D� _֏�+�aS<�$��z5�'��k xK��"@\��<��܋�������\�?pS1�v�|g�W`C߅�Е�oP���|0�������H4� �q�@�#�.G �������N5e){	�5�o��W���G��~j �o�nj2'����F�*'9�4���E�$w��<�Hd������C�ƿ`:���<�̥̕ Y\��"�� x⥶�3pC*�-�/��򵎵����$��߁��\���]5.gR@`�C�h
]�1��H�匒�,/��s���ɲƳ��v+Q�P�D	��F������Aϰ�-�����b���P*��"8�2�7����U܈�VGJ!e�#��f��׈{��K4���L�T k���~C�޹'�X�m�9�gNq*B�M:c$��0�[��XL�yҭ?2�l�x��t���0N�����ӈ�n$+`8V1�����8�ܪ,���Q�X�~)����:]�h�_lXT(�R�	��m�2Y����PD4���j��Y~��1o���]��"$$�mK���:��4H#�O#��fn�˽��yS�Wz�X�lah��+"�M~.t���ߺ��0��]�#n���[ϓ$��W�J=��k��nc����³���=ysz�Y��c��I2!�)A��!&��R^~F��rK�`���~g)�]�#�Z9�W�8n�~��"^9�Y*`�]�G@+��j"₵�mA*��c��c��id����|kO���M{�S���XHU����4,@8����V��k���qMH$�!e�W��&��L ��B����߳]�*���t��M�� �V�w��"ZX�^&���i�H=�]��c�q=֢;���H{c�UV�}"�@ ���C_ ��HA�?���y/���|�g�/���ġ�'�Q�����@�u�l�F����B>L��^�I��b�|B��-��� �:;_h#�/���=�������-�soe��ؒ�F�:M���.�`[G��c��b�'vG�#�q)�U�L�	k��Տ}���g��*?���Wdy��4����/��ǣᚥ1�E�7�]�/q�k@TX�*�=*I��,�x/�io��E@�o�)*�md�5�����S�����ah�W�f{XC���a״�}���M��t��K�k����NGݗ(m�^��B
��2�ɬ<��"p�~|�'�X��{I���cPDl 1��+�󑑠�=�e\jk�U"�L�Ֆ�|�����^���f[��H�$�%�G'A��R�ɱ��lC?O=��^���ޜ�P��;��L��lQ���`��(N�S	A���������l�ش�_K�H.i�Q^�p�k܉R�?E�M9��wUE���֫�3<�'<�b�A�Ԝ]�~<Űqw�_Q�t넱'#�ɞy��w�U�@���B�)���t�.���.�U�UG�0� ��!9Q( ��N�H��L�ЌjvL���*(�뿵 �Xs��\����X�:=��o�-y��G�?
��	u|��Ok�px��7}��g��AP/!%_��)��q������놈��8��K.�e�uEû�|��oP��V8|�5�d�R�@j��K�,��!�G E�����r�� �c�o�N-�WN��Ta��[��G�����X�9�Z]t[�,4�G�D=D��G��S8 �S�U={��d��fرa�(>&y�/�B�vd��:�q�}�k{2$�2Z�U������fA�=��(�k+]�t�X00rr\(˗�SM�`Bi�aub��M�;���Ul�#!Vs���D/���o-�!���� ��=��ρ"����d~A���[��a���]@]��I^�����p�����u�K��J`���c~_ӫ�{Z�៍�d�t�o��FWԟ���Fo���i4�*r��<��zN}l��s]o����~>� ��:@�
�xd����/H�|��W[J�H� �<��FЗk`��y��1�s���9W��i�TU�ʍo4~B��p�Th�	���q���]4����a7�Ue�z}YJ�O�P~gXH����N6��F`7H<{����a����2�Ɵr��oK�Ȝ^�l��������%lxow$)�z�~+�l������?t5~HN�s	��J\���ʭ�6<t�%�Bg1C�H����=�+��Wa��&
B�X3}YJx��r(�C/������f������q�V�ˣ�փT��зLB؛0IUGkPb��[c`M��f�Ù|}^��9�` '����h�lhul˂0�S�;25��Z^�۠u��-�	�5��b\��(�L���\3�rx6��]��0��t;ڑo,���&0��Cd�C��N�����1� �PΒn��(��L@R��������.���*�DG�<	��D���l���s���F�!������9��H�g��:�YÕ>͉�f�	 ���ݓ ,�w8�%4.�,�(c>V�<���I+ 썐�wZ���%��
Y/����k;*�kx^yf�x4���9Wf�ưTة�8sC��L�FsES`�%$+M�q�t�o5,{ˠe+CDDMf�!8�F%]��=�?������G ��@_�8zz�t^Jj$ۗ<���X�Rk�N�;�o��I�����jA]�X6/R͚��z���gL�G��|<��|����Շ��v��7���裸܉�W��M�c�������YE������_`�~��^��ju̠�"�\���"=HP�a�ܻr��������c���ڬK�<z��G2��µ�/�j *���NS�3�+)���e��m�6O���a�p|�(�y�c�S?���D�V�w]j3�q�b��՚V澌��Q�#��]�a�T8�
�9�T�|�Ŧ$,��c��ɑ�����I��2�E�;%����u�bsL�/p�L��/�7v$B��d��I�l��R�E�&S1m��+d˖��nJ�>�0PGV�]�"���V�� �.Lg�N�W�]2g�#yl=�e3�Q����g��3.n�v%�Ɠ���!X��5��R4Lݔ0�=�_|�nϯ},�;�;9����'|レH��Y���I��M������uBђ|u���N�� T�S�|K�~V{4����-R���}�D$��kC��֪��V����ҙ�0�����W�|D��L�*#]i���\xOdt���
.G�ZZ��	>3w%v�*`�ю9��Ϩ8��Lr�jMKI_5���s���{���u1ʻe�T$��I���jWǩcR	�PD��6����m���6<oŬ���_�����~h�R��� ���h\Acf�B\2�n���*��*�o�NcZ��k<�rP�C�ûh�	�{��~����E�o���eh���6F��T���0�V��aʷ�n'3S�B�V	�������NLT-��ts
����uT�fY�v}�d�2ы���]�@��2��z�"<�֣m^
�G�3|�N�rH������m�i��I[�/b�;��RP�:�np�Q�uf�3i�h�q�Z��ґ�]��%�<;&a�� ͈3��U�#�`ë~?�AW���'Y0��6�ڂG-�Y�N�*��|�yڈDC�2������v�A-�nF��(V8��Ǌhzn������%EI	=@%�7�.����J.kܐ��䊜X��k�{�ۢ썛�s��P7�@����a��G����82*��շr����{f���=�`+�!�19�u�������<���檍�h�l����>3�J���|�YL��4+�*�=��S\6r�?��nQV��[
#yy��5�ۯ����ۄt��j^Gc�c�fiξ�玍`ȃ�aP�nc�PU7����<j��6���RC��:�56�l&�b�����e_��;��:�g@|�u���|B	��Zy��22��[�as�Є�#���ʾS���~�PM����#������fن)��\���Om?fP.�)�?�E���>{��>ӳ�Ʌ-S��C����D�
�$�����w��5�Y8G�x�=9��]*2f��^�WS=�f�2>�����Y %�&���m�l���>/�3q�?�̸�����E��$�b����1m�+�8�%Kw����tS�Xk_�`��J~D��߮��o�l6��i���%[��c]o�ef�L����5�w{�"8v��̠K\�]ђp"���JB��a���E�����n$��rbS-g_�X>�i��Ž|��h����tMj%���t f�l*��O-��i��/�vx*��c��e9O>�HRbj�ķ�����̎�免V#�u������N����ձċ	^������=q.�Ϟ�
�j=��F��w4^�
:e:�}�TU�u+"[��5y^�d�G͆�y��������]�?#�J��muwa�]os.��)×d�8�Lk��ࢴ�0���*�Y�n>��cHɰ�҄1uq�t�.�Z ��K���jiY�Jrv�M��t\.�@]�,[d{��$�Ɋ.�h�������ר�����1�/hJDn�xg�Ȑ=Ʀ8{�8�H�3��ݵb��}���|�I.4�>���ҋ�Tj1a%@��B��Yr����:k'��R.�6��3PK"���=1FΚcm�Ҋ��Т���>���w �~����F��ʪ���,��ڪS�뼇�\����/�p�б���ה��;����̞4I,ǘ��3廂�*��U����.��ЉY����<�D�7���m++�$�uW�ϑ���*ܮ�ͬn����~̥F�C�T"|�O}�N��]�ޣ]Φ�EJ�^�m�qm �j��5r�Jo�R��H<�w&�q(j��+��E�4�����b���[�whv'w!CK��^ѧy =�����ʕ�����i����T�P���6w���#
��ml���b컓�F���e�>=��*��"j���~��%��k��� bT��)��Йu�w��o����1O�5�!�;?~��慰�V�����$�ЛT��PDX���� bW*dQ�IX���xy�v=}N����n�c3�OS��Q_�0�~n*%]K���_��S���M:�a�>��D��%?�8��|޺�A��{ҍ���g9�*2��ٍז�/xV��^�����*ż�B͖
v��P���������k͝�pS�� '[��P��˥���p � �Y��}J���E>�2+��m*R�'���B�?�x��������-�`��_�68U�T�$����p|њ�, �
������������H��3��Cz��>	Y0Ƶ�,�֊i?�����$�y	-#Pі �I�4P��f�<� _�{��]��ѧ��űK���&gް��&����#�{<P�$��ILK�?�<�`�k'���|7)�D	��Q֍,�8�iC9�Y&�q{{����f�M�º�f=�[	WWѕ&����(��m��؏m��h�X�wj"W&h�.�Cؙ�j�	==�&C�S�~8�ȹ��sX�k��'�:.#�p��bޤ%�Qhe�e�K�]Ӈ����$K+��T�-���>�W����Fnr�#1 ���`�2"aka��=�)�X� �E�ʔ�#�V��Y�q Y.��n9Fw}\��`9^,�0�$��G� ���s�n�kT^0����H
�#�vn�x1{&�L��R�j��h��յ���7�Ci&��	���t�q����>�s���R����w�:[����a�a:��/��K2���E\�����0s�<p�p�.$����e�Ś��]�EA��`����_HgCXS�7C��{͢�|��>��W ��7��R�8�5���a�:.ܳ4RL��]ˇ�u��fFՕU|�&�be��8#e���l�n�b�24�M������6� �ىY d,M$oSM��Sv�]�7TWW:A���X�I���MGi��Wg�����#%�-��؋�=��2V�m�-���z��B��D�J�^'�#��2�޴���.)�Zq |#��1��ՏL�!��x[p�`��e��!�#���D��]��Q@A��5hqc�>�����b��S�-Lό��'f�!OvRvP^慟�܌ۅ
�o�����Do�[����>	���W� ��m{�x[����,	��Q�2���Q#�l��ɤ�_�}@� �O�r�����	��U�v�26�y�����r��&�`�s�����q�X��)�x���w�B�qM�^92���@뜡z�y�9�8�	 �n�7���t��:a�7��.|4�n����y�|�X���r��= ��ϼU
���r�h�AI@/��Y}��o7���},$�x���@�����z����I�S�b��s]Tn8�ή������ܮ IД����3�Ȕ#�8,�R�D�/Z��GI~=���
f��N�?n�єr�|�D���{bWs ���x�,dH��tY(���0�w��/@޼Fa���J��4����٪��[��O+��ț!���/��Dh�Oځd�`#M�`W\ެ��߷��bգ]~b���B�Xw��!Nm��q_����!v5�͗s �/u7m��v�J���� -�l�	���̚�
t�E�	�`���}&s8!Y�]!m"G����x��p��V-���R��L�|}�d�l�񣰒ۥ��Xs�vw���&�o-,���a�����j MJb���?9S���a����ع>~�>z|���BDR���:Ώz��o�2��Ǿ�ؓ����wb����e$�~H��5JϷ���Z��w��}_�;�P��r]�����Jl�(5����a�O�5�$떜b��oZ�+m~�[�"���	��S��<��Na�)�5�N���ey���8O�䒊x�=	���DWи��M�E���Q��l�� ���m�'Q"sS�N��SE����i����h��Wp�r�}4m�^L��Zxe��o����֧�pr��6%󔆴K���I0邥���Zv̝�	6`^��[�# 
�aKbT����/��7����BpZ����#��
ooQ�߽�sk�J��Z�"(X��Dq�ٮ��>@\�A��W�U�� mKx	��-��6����S��+!��q��9���!d,��s�j$�]��D�(إXl��Pk]SH�rc���� =X7�$�n�|�C������#�&/ݤ]Y{���:%zK�_�(`۹z��A]����i�K��&�..�Bk�gޣ�Gi5Ԭ#;#i' ����ZNXoz/���t�O�?�������2 O��>J� �Y�[��Mdh�M��!Џf�b.���VA�m�
2R!HH����-��a��}8����:�z���71;L����q}K������e$�)Z�W�֊˃m|���\��ڿ�%������s�3�iуO� /4��{�.����Z� �n|��b�0��H���::��x�@bW����[���k�=XMf�}j�^�v(8L��3`�>�� ��]K��i�k`[F�H_L��!��Yd�����rv��猦M�k]�G0%=nȁ�+x!�6 &t&��������{�1�:�l�ˍ>V���{
�C����9l`�ێ�RlN�<5���cӯ�����~T��I�c�jvC_�3f���LG#�v�5���Јi�Z[�d����q=�#��qA�.�6�>M"kAl����*��#0�[�YFg+�ھ����%��Oƾ��e���[d�ē�z�ݻ���d�>���M��CȪ���m� ����L�����$:f�-�h�v�ϊ��ߵ��nM$&�����rI�`���ʶ�aT�9s7
oOr��Ն��sMfIDgg'Ѡ�����|:�W��R�ы�+��֡����b��P���_���9��p=�s �Pa+C,�/��H���!FJ�	�u"�����x��^O��M�i��xL��nV���r��;	dJɇG;�\�Ҥ9S���-�!+�`�r�=�I��)�-~d��p.)���t��ZTx��?/��q�P��4�E!������ր+�-xs�MHV��r:�mV����k�)���3F<*SBH0�5h�1�&Cqo�j4��z����
�<���#��Y�<�*U�r��d��n��������la����B��צ�ؖd��̆��-��x��Ys�F����J��W��B�[@ ���TA�J��fض[׼�o
|+�TP�&	VQ���=w��O��a��O�l��R��ס7�8�?���>LQ���$n�A�m�w�ŷ5�X.g�t�_�'{�§�*��fnH� p[-��m�-��E��F8+�'(6&f1�G(ʠs�G��۽20H���3^�X�30o���GG���ȔDT$�e9���dC ����,������U�8je�Z�&��㠎s��3^����z��Li(��������t��B�^3���Ʊ�x4H�x�vǙ�M�ݗ	ȸ������r{g$C�r̰Ʒ2bp{��Y�y]%B�B��&S������)�w�)j�F{��T;E�Z	��/n{Ǵս*������䱉�p�^�.I��JM���Z���+�l��[��B����yZ,�6Hkی��t �MH�*�݌�ح�P�
8���Yq���ȞjK�fKL��̦$<�@&M���p���9I<Bb���DFݔ~3������j�}�J*�����Cu��KS�$��j̎����j�����C���X�ڽ�&��`*{��_�g�ڊiZ��0�x1~�M}
���q#vi���D��L��~$�Y�C�fɴ5��+3!��\�����茈�����i�*�>.?����!�'��IjtG�ҩ����Ga�����������
̺�ˌGE�^��e�tcX�(���fZB�:�� *۲�@0�=��`�ƥ�dQʨ9<f �2�1��A���H��K�+���6Hx<��@MZ���8����)q��~�d�~���E��R��n������^�|k.P�{t����2i<�qRq���հG�[E��yr��NNV�E�T��{>� �T�	�R�Q�Y�K�ڜ�<�b�8�>Ug%�j����!�+W}�:I�0]�?��ݙ��'c���-�2	�/X@��C>�k$��"����A��d��p�a���n��S4
�מ�����)�C� ����<J�V
���#)zeZ׫)-$������&�����6�����#Cyi�m#�n�"�ɩ?�*�+�Ľ��c���c#VG�$��͈9]�Q���SX��P�P��� ?�/��IGӡ8nzu�>�*��P!%���s���Js�����f@v��g����* ��q����@#^h:��(1�t��v��# 	V �OtfSƓŎ����u��3ay���ƹ1�
���X���2ZҿҀ^�$��h \P��U��F�Q�D�Z��I^2��*%h;�2�Ù��TՄv��H9�{�P�%��-N�~W{�:���G��:ή�`�@, ǒ��m`��E�In��2��߁@�-���Z�E�`°�*��H~�y	��?dM��]������<˶�!��ˋ�.O��p(�������RSI�eO�؁���*M90V&�p5k���C]��b��&�HރX36��T���JS��$��T���WEO���ҹ8�p�`��q���Nn���#�Q�d����r ������`U�X��̛�L��?�gF�g~���ҺjWT�X�W�����2ƕ��)q��J��61V��!�x�V�nfE|�X=�3��K����h��fhk�L�~-�i��N����n��M��ؚ���ȴX��D<�	L[���u� -�����	q����Q�T��Z+��l�<��v���;h �3�������͊tʶ^ �,>���'�ƭW��de�F����n�`#	��_�\��MW&�]9����Cu��`uj�Y��^����I1J�i#��z��CO�C�����{SO���&����u�W��k':��6��3q�0�v�#�;9�s��x������c8��:)�P��l'�ƟӀ_���c��m�S�m�$����֢gE�b�LǦ�&��m���:V�6Q���Ŵ����[��*�ba/�I�r�g�������}�z��#g{3�tЛ��A&�Bll��CTŮ����h#�m���4J	�?K���Ӑ�H�����D�G�j���iB[!�J�PT?��sw|�l}�g}�'Pm�E7�0���&�b>8 ��j;�X*�So�p:�}|5J��`k^��D��_}�%7�p-��P7n���h����̅����Av��ν�*OA���H����9+�ҷeʸf_!?�*��m�꪿-z�"֐n�Uͪ�N䞈�Mz����5�=��!MhOY!J���%0S�ϙ��LpP�4W�}�O	k��o���������L����А��UR��{�ɉ��$��# 9�0M] �QL��+U(����c�mC������K$��`;�
 8!��ýϤ�ٚG�N�%�M�c��K�e�5�~p�V��%!U�7�W�,b���nA�Є�X���6�3���tr��yFjϻ�Τ�MPU���t��:�ی��CE-�k��3+� '.߹���x%F\���[�6�}�:���F3l�H��[2�E���L���6:��$�u����2�R�poݫ��ho�u�Q��V@qΠ2�IC���X��=��w�����f�����uJ��6��.7s���*��u$�r�ծ&���0Y�P+�`4���g"�!�\N���Z"kp81mғl�o��`쨧t�a�N���ܱ�yj7]h8�'~_������KIV��⣺�xAl�%���ډh��cmi��Q�M��x��
c�J>4.�{�:O|���d�|f��6�7Ծ�f�q���������p�趈��X�����	�c*㽐�nk���G2t	Ԏܮ<_1m�]���l����Db����;�.�������^����9 w�Ӝ'*�[�N�L�ٽ����s���Y/-�J�op����M0yC�Î#�miX�xz��J����y����u!����oH7�d���Jt�j��_$F�v�S�<�qNoD3`�Ǐ�9��]�\Es���A���{9 �`��� �م�%P��7�\���3l��Y�K� �_@�er�и�tX'�C2�RA�qC
˄���	~�l��]5�C�{A�Fn��3ה��=��H����&�:��\A��w�p�Z�c�R�O�5pc�L�Id���yqӒ(�UiO)�~�h�WK�x���-E�6F&��`�*c� �|����3A��fж�vk����*�r�u�e�S�젅gV��d�� Ʊ��$P��}w���gQ��L��� �)���o*iX��/��w���D�1�B�"MIE��4�����L�M�R�����O���*l����vi[O�'�w���F:CX</$��qe���XZ���[4���D7��LM�g(ɀ+�䥟膲�u�zvC�3�0��s���� �V����~��C��%�@W���jt�w���z���.Y!�5ӭ��am�E���v߾��vn}��T2D�ۈjv���[�D����=k�oׄ��|�����snH>Θ�E��H���s�I�(+9�e�nr�'��⏏����o'����n�E�+�_R,`��)���Ǆ�d>�>��3��v���5�G�z�y���\�<�.�W<J0w衞�oZ_��",s�bglH���̅�u ��
�``�^���a�"U�,eG��A1��B�D��H	�`q
ѭ�ft���/����@������T���7�r�^�I;.��;��1y����$tea�;jc��.H�)�G{�	I���Cc��kiA e���u&��������7 �{0E<�^1���23K�6��sK�d��#���S�Q$��w�5���|,�s�b�����u��e�۟��Yj�C��E�y�LB�3�Ԣ�]���hU��-�j�����#��.s�2�.�J�&��dJ�e�� @�V'�^�ϐը��ކ�-�	�}���;�ʆ 0�->�Gu��A�!1#�\H��	k�CK+��[#&��-�V��3�$˨���G��^ō��#�D�@�S���&�`qӍ"�\��.L�!��`:LCj�7����=잟�>SW�xx���ǔS��j�vwuk����Yٲ1�Ac�$ �#�=�U�ģH�C,j�ޡ�*]��
|�N$�C޾{>V�-��o�a�f��M��b�Μ1����
�М�� ��v��o�]�i�j,i�wn,��1�u1Z1�S��m�G ����2׭�س�Tmػߵ�oș�T�3��������������^�y�Q�+��gR8�?S��O�(B�0�Jp�l?�U��@0�e�B�^��~��!W�#�&� ���A��oo�(���^"]��`�?|'��q��n�4�V�<�]!0r���RW�X:��ļ��`Ֆ�;|��.�7(�Wډ��`��	(���/@J�>Ir���?@01\*^�Hm� ��M �=�}�X�7�k�(�\����65iG[P>|ȫ��!j<����gIz�U,�T6��`9"1d�׹Ԡw�����"�4�de7eov�M?���KV@�Eu����ۤ��W��g�15l����:�0�t�.�+^� �O4�ʫ?���՝=t�X��c?��4Ǔ �F����;��oy:$U;����#7���<�����FM��*B�������<�ܥ3�����fo�qZ�k/sl���]��ǁ4(�dX�����+�~�A�|�U��C�;��!\8��I�[�{�u��ڀ��Cu$(���*m:?E��]�nv�TkR�M��WgV�X������|���b�ނ��J����-�o�n�R&�hm��CT�8R��\^�d�_�i�M-��U�4���	֡WQ���O�m�k��tU��t�����hf^������N"�~T#�֠c�����`����gǐ4E��[XsKj1�P`z� e���Z4�TV�#���djN��:-�Y���e��a��CR�N
�h۽�َ� ���� 0{5����?��}�1^�HR�ht��@��Uo�#`=�s���~;>V����@)��O�^Qt6飞@!���o��3�)����%�*�s*8$� ##�i�`{�F�b/�QU��g�x�N�w/H���$p��
3Oy���fj��p3d
� B��_���
���O?��/e�fº�=�� ,2��<]��XOP�)Qu�xe 	J�l�*�����5o����:>���;�y�B����ܸ��`�t�5؇�����εG�$;��fl[Jn}�����6��a��t#�K)iw�65�h8���B�h���V Τ ��c}��JU�
��� 1���`�C�5a�B�,��^��Ky�j@��AY�q�Q���͑ܭ&M� �=[oK/iL&�>��8�0v@�b/�?U^��I�#�t�]�\Mb}�0�r{�Y�^u���`���K��J�['�)5���fP���2#B^*Q� js;���ݩ�̇��x�p��c�d�nڋ�v����hc���=Y,�9��փ���fy���Tp�l�̼��t;b�~��'z�(C#��/s\㛍�ډׅ���|��O���P����U��d�z`7%��Њq�����3*�k�4�ʒS�̯1����~�I����z{E�ri��x�`�
զ�{��QnQ�Ái�մ�}"��VL�e�����T�.9B|g1�A 4nA�G���sӢ�A�_�����19�	���rV����/�]�����n�d�Vg!�u#.�+���t�y���t%������K-����\c�Ʉ,���䳚W56-�䭻rN�g"�r�]q#�8YSWzvv� KqP���H�&�'A��K���]�gh��27��x}�:\�͋���f��Tkd;�-����dd]j�`�r5�]������_n����'�L� ("K�~���#�����	�f�(�3�t�!Xz �&v����|ԴSeV(b "vT��  m]�6_�-�j�Q�T�?ThN��>�$�Vg�v!�E�=ŏd_�	kmd]��w��a�p�%Ϧ�h�̴#�F��ua�>~jV��ul���d]_ь�:��y�rR�/_P�j�i�c�;��|�r ư�匫��=Kw�6H>��$Mm7wζy���r�����~9�r��٢ h�� �d�/(�G��=0�!�fˢ�C*�Τ#jx��b�+%�Z@��M��Cٝ�mN�3�p��3"�3�����V��i�x���#(�=.�A�����mY4�_����rP1�:_�QoAg&`�52��N�HWB���)�*�W�]�)07�G�f��NU� f��[>����u��ϴ1��^CfO嫥J����N�1�+�j}ug^4�ا>�e+I��o.�tÉ�?�C��k�*p�i�u+e�媱Ƹ8wΪ��2�zN���.Ѕ�oRl�_-�YY���,����~k�M�,_�lL�_j�]!�|%+�j�"���=z)�_��;iт��cn��i鈹="ݍ	�����f@]H�vz�r�XAL`�[�_�(�ՙ�lS����^aAz�ސ2�̔W��McO{Vĸ?�-?�O��>IO]�;�$�s	ֲ�	�_I���Y>��m륄�����3�$�¨�'$��T#�¬2o���=���Q8�c:�c�/����'k���"	Nlkc����}�?�DaH���,��]�g���k�Z�hdr⶟�}侠N�#T�P]D���6��kF�L�H�AO�7�p�of?'��⼓V$���׌�l�c�=���@|������99�VV�����[V�[��?�?�F�4��G2j�j%?:EQ�ၬV3 �q�9��#R��8F.��4��ғ���S]q.�L�'�&/Cl�W!�+i�����- �U��&�}�B�2G
k���Fh�_+t����Ui_i S
�~���a��w��a���˱<UT��6}C+!DT�6��(4l��*g��PGM�#ݒ�Dd��6Q�b���币���Ga(G��I�o��Ĉ"��/�y�Z���6��Lq�s���L����*(��dM
���ߕ���b('tc�U��6[�
m��^��_�m���û��XgK8����]�oB�fBM�`	��5ȸ�ީ��+.`_��*�&q�tP��� �K��:T�'.�k`�89%�s� bDvⱕ�/A����0K(�9�B����˗�Z[��}�o4� �Z���1��h���ߝ�VO�9
6�,0�5oG
����`��n��;,��E�����^{w_,�5���W��Wya�I�`F��'6�E|����BCi*>��h���$�0#/pݦ�n)t��8F�;�b�W��
%�: ���X��R�^Õ�[x6h���j�=��}�ݰ���N��O��9)���HCȋI�����(c~2Gꋝ��su�>�o��ɅO^��= c��ćo�,��!x7��`��ID�ZI|�{�Pg�eB�U~.��5�H���8;k�8hS/T❖�!j;AdÒ���/�Z�.�ӟz�jw-��0 �닚Gz������hsc�G��K-W [�X8�!�W��E��-�G��Gp��p�L�!6�33�
m%k�,���9cL�*הG�5߸�dI���_kΐ����R�P}.�����q�װ\w��(�:�h3߿j�:���~]��o/�Z��6��n�-�*�0�{�Ǒ ��vw@�tsKJ�M�Lti�k�`��a`Df��h�W��!k�!K��?�ta}ϯ�k�i:�K">pŚb�7�N.��P�&]H�*cK�Mu�lZ�宖Mv����m�i}	��)7YM`��|�
���0�d����	�b��$]e.Cp��ur6�P4�r ��k�N3��h���d��E�ٚ��5D]�nL�V4�K-�<���A?,�0��_�/��vQ2��[D@rX1ںq��+lv��k��Ē
��N��<��\�]O�%.���:�YRp~�z%F�q7��/���75��
�Il�r�-P�Z$H�Qso�yuG���a��2lPd]�%:>9,�	#Q� ۪��&���c�p�b��k[�����!v|��J��.�6�߂ii���C4ၙ����=�X�s!۹�a���'�V0��	?P��f[���.8��Y����/�D�8]�s��Op�mz�x�c�ǒ$]g�uY;���O2ܓ�tã��ФhT�a
��.�R	ԧ���H�Pv`��ay�$;N��C�Ї�<9��L1	��
Ue_�]�:o���8-L��vD��QL�츊����RNi���»Q�Фze�k�Je�lj��TmW���ZU���`Y����+�2[�|a:���&�l�(n��\t_�u���P	6LG���-{��~/�=^�A���ʘ����(��c&�D�$+��G2F�����!��zo���ӂ|�G��c�@d����-���x�zn�ߏ�o���['��}��B~Ho=awޤ�?p��(f��͗XFijM�ϣ�t8L������F�7�fgYd��֜��@F$(�X�M���0� Ć�Sա$n�ܪ��3�u����Z�ޝe��'w�M�1��W�u��Z��0q�*�%�M}��x�+Kɸ���]_~���u&���y:Q�^��G2�bU�-vP���a���vo,ɋ1�d�d��̔b)߄�Vi��']8}�E�\ ��vT:y�be���螐c���q|�3��%f�`���8x�2�^�qh��rI�oN@�9|0��h�������)tEy=ZE5��2S%fL��1�?^�-��0��b��NW*����`��Z��+�e��i�������Y�:�i]� D	��v�U�H>db�;tĚ%�YLF�Ǡ�jb�`[�q���^�85�Q󀯖/�M����']~�
y����L��l��ֈ��Ų�K'b;�9�?�"�����X�.I�t0^lݬ�c��wR�>Τ��먣�`.�Xe�=L�mt�fsm�Qr�'�g�n��tc��j���y�s�8���_8������8+&�0PS��Q�)�t�*\:�[nxF�>�^љAQYh��D4��z/��\�ؘd�ыQ����Fu�˂��y��Ҩ~'�@�Y�+!"�6����t���J��S�+�	um�=�.�|�*��ӊC���	W�y2�.�%�,U ��^��d�ntu��lT���r���k�*c!L� 0�Pu���Yr\��&^��|S�D]�����n�m$�bG
�/h ����?X�N[��)Z��|�=ߗ�����2�^h�[)R�i,@��%�^�2���#T\r���A���5��j�O�R!��a�غ^!j��!Nnl�x$��_������TB��.9h�����|	�/���
```
### 1. Effortless transitions when scrolling

When scrolling is triggered on the `html` element itself, we'd like the behavior of the scroll to be as fluid as possible.

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/1-style.css`

**💡 Solution — `styles/1-style.css`**

```css
html {
    scroll-behavior: smooth;
}
```
### 2. Do you know your color values?

Based on `styles/1-style.css`, create the following declarations:

- For the `body`, set the foreground color value to `#161616` 
- For all anchor elements, set the foreground color value to `#161616`
- All elements with the class `visually-hidden` should have their display to `none`
- All elements with the class `card-category`, should have their foreground color set to `#D73953`
- All elements with the class `section-tagline` should have their foreground color set to `#D73953`

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/2-style.css`

**💡 Solution — `styles/2-style.css`**

```css
html {
    scroll-behavior: smooth;
}

body {
    color: #161616;
}

a {
    color: #161616;
}

.visually-hidden {
    display: none;
}

.card-category {
    color: #D73953;
}

.section-tagline {
    color: #D73953;
}
```
### 3. Reuse and repeat. A programmer's life should be simple with variables

Based on `styles/2-style.css`:

- Target the `root` element and define the following custom properties:
	- `color-primary` set to `#d73953`
	- `color-black` set to `#090909`
	- `color-white` set to `#ffffff`
	- `color-light-grey` set to `#f3f3f3`
	- `color-dark-grey` set to `#353535`
	- `text-color` set to `color-black`
- Revisit the `section-tagline` and `card-category` declarations and reset their color to `color-primary`
- Revisit the `body` and anchor declarations and reset their color to `text-color`
 
 **Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/3-style.css`

**💡 Solution — `styles/3-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
}

html {
    scroll-behavior: smooth;
}

body {
    color: var(--text-color);
}

a {
    color: var(--text-color);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}
```
### 4. Variables for storing certain font types

Based on `styles/3-style.css`: 

- Targeting the `root` element, create 2 custom font-family properties `font-family-base` and `font-family-title` with the same list of fonts:
	- set the first choice font as `Helvetica Neue`
	- set the second choice font as `Helvetica`
	- set the third choice font as `Arial`
	- set the last choice font as `sans-serif`
- Set `body`'s font-family to `font-family-base`
- Create a new declaration targeting all 6 levels of heading tags
	- set its font-family to `font-family-title`

**Does not need to pass W3C**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/4-style.css`

**💡 Solution — `styles/4-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
}

a {
    color: var(--text-color);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
}
```
### 5. Variables for the font size

Based on `styles/4-style.css`:

- Targeting the `root` selector, create the following custom properties:
	- `font-size-small` set to `1.2rem`
	- `font-size-medium` set to `1.6rem`
	- `font-size-large` set to `1.8rem`
	- `font-size-x-large` set to `2.3rem`
	- `font-size-xx-large` set to `4.8rem`
- All fonts in the `html` element should be at `62.5%` of their normal size
- Any fonts in the `body` should have their sizes set to `font-size-medium`

**Does not need to pass W3C**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/5-style.css`

**💡 Solution — `styles/5-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
}

a {
    color: var(--text-color);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
}
```
### 6. Variables for the font-weight

Based on `styles/5-style.css`

- Targeting the `root` element, create the following custom properties:
	- `font-weight-regular` set to `400`
	- `font-weight-bold` set to `700`
- Set the boldness of fonts in the `body` to `font-weight-regular`
- Set the boldness of fonts in the headings to `font-weight-bold`

**Does not need to pass W3C**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/6-style.css`

**💡 Solution — `styles/6-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
}

a {
    color: var(--text-color);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 7. Integrating Google Fonts into the CSS file

Based on `styles/6-style.css`:

- Add `Open Sans` as the first choice font for `font-family-base`, with the previous fonts shifted down accordingly
- Add `Raleway` as the first choice font for `font-family-title`, with the previous fonts shifted down accordingly

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/7-style.css`

**💡 Solution — `styles/7-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
}

a {
    color: var(--text-color);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 8. Defining line heights

Based on `styles/7-style.css`:

- Targeting `root`, create the following custom properties:
	- `line-height-small` set to `1.2`
	- `line-height-base` set to `1.5`
	- `line-height-big` set to `1.8`
- Set the minimum height of line boxes in the `body` to `line-height-base`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/8-style.css`

**💡 Solution — `styles/8-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a {
    color: var(--text-color);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 9. Links are decorated by default, time to remove them

Based on `styles/8-style.css`

Style the anchor elements so the text isn't decorated with anything

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/9-style.css`

**💡 Solution — `styles/9-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a {
    color: var(--text-color);
    text-decoration: none;
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 10. Centering the section titles

Based on `styles/9-style.css`:

- Create a new custom property `section-header-align` and set it to `center`
- Just above the `section-tagline` declaration, create a new declaration targeting the class `section-header`
	- Set horizontal alignment of that class with `section-header-align`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/10-style.css`

**💡 Solution — `styles/10-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a {
    color: var(--text-color);
    text-decoration: none;
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-tagline {
    color: var(--color-primary);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 11. Add more styles to the section tagline

Based on `styles/10-style.css`:

- Create a custom property `section-tagline-transform` and set it to `uppercase`
- Targeting the `section-tagline` class:
	- Set the family of fonts to `font-family-title`
	- By using the property `section-tagline-transform`, transform the text
	- Set the weight of fonts to `font-weight-bold`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/11-style.css`

**💡 Solution — `styles/11-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a {
    color: var(--text-color);
    text-decoration: none;
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 12. Adding more styling to the section title

Based on `styles/11-style.css`:

- Create the following custom properties:
	- `section-title-margin` set to `0`
	- `section-title-color` set to `color-black`


Just above the `section-tagline` declaration, create a new declaration targeting the `section-title` class

- Set the family of fonts to `font-family-title`
- Set the font size to `font-size-xx-large`
- Set the font weight to `font-weight-bold`
- Use the `section-title-margin` to set the margin
- Use the `section-title-color` to set the text color

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/12-style.css`

**💡 Solution — `styles/12-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a {
    color: var(--text-color);
    text-decoration: none;
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 13. Pseudo Classes

Based on `styles/12-style.css`:

- Ensure that the declaration targeting anchor elements only targets those containing a hyperlink
- Directly after this declaration, target the visited state for the link
	- Italicize the text
- Directly after the visited state, target the hover state for the link
	- Decorate the links with an underline when hovering
- Directly after the hover state, target the active state for the link
	- Set the color of the background with the variable `color-light-grey`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/13-style.css`

**💡 Solution — `styles/13-style.css`**

```css
:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 14. Resetting the CSS stylesheet for browser consistency

Based on `styles/13-style.css`:

Normalize your CSS file using [necolas' normalize.css](https://github.com/necolas/normalize.css/blob/master/normalize.css) with [this version](https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css).

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/14-style.css`

**💡 Solution — `styles/14-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 15. Add universal box-sizing

Based on `styles/14-style.css`:

Just before the styling for `html`, add a universal box sizing rule

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/15-style.css`

**💡 Solution — `styles/15-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 16. Styling the container

Based on `styles/15-style.css`:

After the styles for `.section-tagline`,

Target the `container` class and set the following:

-  `960px` wide
- evenly distribute the margins on both the left and and right side

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/16-style.css`

**💡 Solution — `styles/16-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section-header {
    text-align: var(--section-header-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}
```
### 17. Adding padding to sections

Based on `styles/16-style.css`:

- Create the following custom properties:
	- `section-padding` set to `5rem 0`
	- `section-header-padding` set to `0 0 3rem`
	- `section-body-padding` set to `0 0 3rem`
	- `section-footer-padding` set to `3rem 0 0`
	- `section-footer-align` set to `center`
	- `footer-padding` set to `5rem 0 1rem`
- Just before the `section-header` declaration, target the class `section` and set the padding on all 4 sides to `section-padding`
- Set `.section-header`'s pad all 4 sides with `section-header-padding`
- Following the `section-header` declaration, target the `section-body` class, pad all 4 sides with `section-body-padding`
- Following the `section-body` declaration, target the `section-footer` class, pad all 4 sides with `section-footer-padding` and set the horizontal alignment with `section-footer-align`
- At the end of your style file, target the class `footer`, pad all 4 sides of the selected element with `footer-padding`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/17-style.css`

**💡 Solution — `styles/17-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.footer {
    padding: var(--footer-padding);
}
```
### 18. Customizing the navbar

Based on `styles/17-style.css`:

- Targeting the `navbar-menu` class, let it float to the right
- For the `nav` class:
	- the margin on all sides should be set to `0`
	- the padding on all sides should be set to `0`
	- The styling on the list should not use anything
	- center align the text
- For the `nav-item` class in `nav` class:
	- set the family of fonts to `nav-item-font-family`
	- set the boldness of fonts to `nav-item-font-weight`
	- set the size of fonts to `nav-item-font-size`
	- set the spacing between text characters to `nav-item-letter-spacing`
	- set the display to `nav-item-display`
	- set the margin on all sides to `nav-item-margin`
- For the `nav-link` class in `nav` class:
	 - set the display to `block`
	 - set the padding to half of the root element for top and bottom, and equal to the root element for left and right
- While hovering over the `nav-link` class in `nav` class, set their foreground color value to `nav-item-link-hover`
- Create the following custom properties:
	- `nav-item-font-family` set to `font-family-title`
	- `nav-item-font-weight` set to `font-weight-bold`
	- `nav-item-font-size` set to`font-size-medium`
	- `nav-item-letter-spacing` set to 4% of the root element
	- `nav-item-display` to `inline-block`
	- `nav-item-margin`to 3 times the root element on the bottom and `0` elsewhere
	- `nav-item-link-hover` set to `color-primary`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/18-style.css`

**💡 Solution — `styles/18-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

.footer {
    padding: var(--footer-padding);
}
```
### 19. Grid styling and custom variables

Based on `styles/18-style.css`:

- Create the custom property `section-tagline-margin` set to `0`
- Set the margins for the `section-tagline` class to `section-tagline-margin`
- For all `ul` with the class `row`:
	- 0 margins all around
	- No padding all around
	- the list should not have any default styles at all
- For the `col-1-3` class:
	- set the width to 33.33% of its parent
	- float it to the left
	- set its padding to half of the root element
- For the `col-1-2` class:
	- set the width to 50% of the parent
	- float it to the left
	- set its padding to half of the root element
- For the `footer-copyright` class:
	- No margins
	- Set the size of the fonts to `font-size-small`
	- set the foreground color to `text-color`
- For all `ul`  tag in the `footer` class, align the text to the right

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/19-style.css`

**💡 Solution — `styles/19-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.col-1-3 {
    width: 33.33%;
    float: left;
    padding: 0.5rem;
}

.col-1-2 {
    width: 50%;
    float: left;
    padding: 0.5rem;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}
```
### 20. Clear the context of the grid

Based on `styles/19-style.css`:

Write a CSS rule that creates a new row after each instance of the class `row` with the following properties:

- no content
- displayed as a table
- do not allow any floating elements on either side

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/20-style.css`

**💡 Solution — `styles/20-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

.col-1-3 {
    width: 33.33%;
    float: left;
    padding: 0.5rem;
}

.col-1-2 {
    width: 50%;
    float: left;
    padding: 0.5rem;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}
```
### 21. Simplify the col- selector

Based on `styles/20-style.css`:

- Select all classes that start with `col-`
	- float them to the left
	- set their padding to half of the root element
	- *Hint: be mindful of specificity*
- Remove references to these common properties for the individual `col-1-3` and `col-1-2` classes

**Does not need w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/21-style.css`

**💡 Solution — `styles/21-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}
```
### 22. Add a dark theme to sections

Based on `styles/21-style.css`:

Style the data-section-theme="dark" with these rules:

- Redefine the custom property `text-color` to the `color-white` 
- Redefine the custom property `section-title-color` to `color-white`
- Set the background to the variable `color-black`

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/22-style.css`

**💡 Solution — `styles/22-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}
```
### 23. Fix issues for dark theme

Based on `styles/22-style.css`:

Style the `footer-address` class

- Set the color of the text to the `text-color` property

Style the `social-link` class:

- Style it so that it renders as a block element

Style the `social-link` class that also selects the `svg` children

 - Fill in the color of the svg children with the `text-color` variable

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/23-style.css`

**💡 Solution — `styles/23-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}
```
### 24. Add background and hover state to services

Based on `styles/23-style.css`

Target `card-title` that is inside `card-services`

- The margin on all sides should be none at all

Target `a` that is inside `card-services`

- Have them render as block level elements
- The padding should be set to 2x the root element
- Set the background color to the variable `color-light-grey`

Target the hover state of `a` that is inside `card-services`

- Set the foreground color to the variable `color-white`
- Set the color of the background to the variable `color-primary`
- Text should not be decorated at all

**Does not need to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/24-style.css`

**💡 Solution — `styles/24-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}

.card-services .card-title {
    margin: 0;
}

.card-services a {
    display: block;
    padding: 2rem;
    background-color: var(--color-light-grey);
}

.card-services a:hover {
    color: var(--color-white);
    background-color: var(--color-primary);
    text-decoration: none;
}
```
### 25. Add border to the button

Based on `styles/24-style.css`

Add custom properties to the root selector in the css file

- Name: `button-display`, Value: `inline-block`
- Name: `button-padding`, Value: `1.5rem 3rem`
- Name: `button-border`, Value: `0.2rem solid var(--color-primary)`
- Name: `button-color`, Value: `color-black`
- Name: `button-text-decoration`, Value: `none`
- Name: `button-font-size`, Value: `font-size-large`
- Name: `button-hover-color`, Value: `color-white`
- Name: `button-hover-text-decoration`, Value: `none`
- Name: `button-hover-background`, Value: `color-primary`

Add these selectors after the selector for anchor links in active state:

- Create the button class selector
	- Set the display of the button to the variable `button-display`
	- Add padding all around with the variable `button-padding`
	- Style the border with the variable `button-border`
	- Set the size of fonts to the variable `button-font-size`
	- Set the foreground color to the variable `button-color`
	- Decorated text should have the value of the variable `button-text-decoration`

- Create the hover state of the button class selector
	- Set the foreground color value to the variable `button-hover-color`
	- Decorated text should have the value of the variable `button-hover-text-decoration`
	- Use the value of the variable `button-hover-background` for the background

- In `[data-section-theme="dark"]`, add the variable
	- Create a custom property `button-color` pointing to the variable `color-white`

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/25-style.css`

**💡 Solution — `styles/25-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
    --button-display: inline-block;
    --button-padding: 1.5rem 3rem;
    --button-border: 0.2rem solid var(--color-primary);
    --button-color: var(--color-black);
    --button-text-decoration: none;
    --button-font-size: var(--font-size-large);
    --button-hover-color: var(--color-white);
    --button-hover-text-decoration: none;
    --button-hover-background: var(--color-primary);
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.button {
    display: var(--button-display);
    padding: var(--button-padding);
    border: var(--button-border);
    font-size: var(--button-font-size);
    color: var(--button-color);
    text-decoration: var(--button-text-decoration);
}

.button:hover {
    color: var(--button-hover-color);
    text-decoration: var(--button-hover-text-decoration);
    background: var(--button-hover-background);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    --button-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}

.card-services .card-title {
    margin: 0;
}

.card-services a {
    display: block;
    padding: 2rem;
    background-color: var(--color-light-grey);
}

.card-services a:hover {
    color: var(--color-white);
    background-color: var(--color-primary);
    text-decoration: none;
}
```
### 26. Add border radius to images

Based on `styles/25-style.css`


Add the `card-testimonial` selector

- Center align the text

Target the `card-avatar` that is inside the `card-testimonial`

- Round the radius on all sides at 50%
- Set the width to 10x the root element
- Set the height to 10x the root element

Target the `<cite>` HTML tag which is inside `card-quote` inside the `card-testimonial`

- Style as a block level element
- Pad the top with 1x the root element
- Set the foreground color value to the value of the color-primary variable

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/26-style.css`

**💡 Solution — `styles/26-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
    --button-display: inline-block;
    --button-padding: 1.5rem 3rem;
    --button-border: 0.2rem solid var(--color-primary);
    --button-color: var(--color-black);
    --button-text-decoration: none;
    --button-font-size: var(--font-size-large);
    --button-hover-color: var(--color-white);
    --button-hover-text-decoration: none;
    --button-hover-background: var(--color-primary);
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.button {
    display: var(--button-display);
    padding: var(--button-padding);
    border: var(--button-border);
    font-size: var(--button-font-size);
    color: var(--button-color);
    text-decoration: var(--button-text-decoration);
}

.button:hover {
    color: var(--button-hover-color);
    text-decoration: var(--button-hover-text-decoration);
    background: var(--button-hover-background);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    --button-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}

.card-services .card-title {
    margin: 0;
}

.card-services a {
    display: block;
    padding: 2rem;
    background-color: var(--color-light-grey);
}

.card-services a:hover {
    color: var(--color-white);
    background-color: var(--color-primary);
    text-decoration: none;
}

.card-testimonial {
    text-align: center;
}

.card-testimonial .card-avatar {
    border-radius: 50%;
    width: 10rem;
    height: 10rem;
}

.card-testimonial .card-quote cite {
    display: block;
    padding-top: 1rem;
    color: var(--color-primary);
}
```
### 27. Styling the section hero

Based on `styles/26-style.css`

Add the `section-hero` selector

- Set the size of the background using 2-value syntax
- Width should be `90rem` and the height should be set automatic

Target the `section-title` inside the `section-hero`

- Add 5rem of margin to the bottom

Target the `section-inner` inside the `section-hero`

- Add 10rem, 40rem, 2rem, and 0 to the padding on the top, right, bottom, left all in 1 rule

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/27-style.css`

**💡 Solution — `styles/27-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
    --button-display: inline-block;
    --button-padding: 1.5rem 3rem;
    --button-border: 0.2rem solid var(--color-primary);
    --button-color: var(--color-black);
    --button-text-decoration: none;
    --button-font-size: var(--font-size-large);
    --button-hover-color: var(--color-white);
    --button-hover-text-decoration: none;
    --button-hover-background: var(--color-primary);
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.button {
    display: var(--button-display);
    padding: var(--button-padding);
    border: var(--button-border);
    font-size: var(--button-font-size);
    color: var(--button-color);
    text-decoration: var(--button-text-decoration);
}

.button:hover {
    color: var(--button-hover-color);
    text-decoration: var(--button-hover-text-decoration);
    background: var(--button-hover-background);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    --button-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}

.card-services .card-title {
    margin: 0;
}

.card-services a {
    display: block;
    padding: 2rem;
    background-color: var(--color-light-grey);
}

.card-services a:hover {
    color: var(--color-white);
    background-color: var(--color-primary);
    text-decoration: none;
}

.card-testimonial {
    text-align: center;
}

.card-testimonial .card-avatar {
    border-radius: 50%;
    width: 10rem;
    height: 10rem;
}

.card-testimonial .card-quote cite {
    display: block;
    padding-top: 1rem;
    color: var(--color-primary);
}

.section-hero {
    background-size: 90rem auto;
}

.section-hero .section-title {
    margin-bottom: 5rem;
}

.section-hero .section-inner {
    padding: 10rem 40rem 2rem 0;
}
```
### 28. Fixing the header and menu navigation bar

Based on `styles/27-style.css`

Create these custom properties

- Name: `header-padding`, Value: `4rem 0 0`
- Name: `header-logo-position`, Value: `relative`
- Name: `header-logo-link-display`, Value: `inline-block`
- Name: `header-logo-link-position`, Value: `absolute`
- Name: `header-logo-link-top`, Value: `-1rem`
- Name: `header-logo-link-left`, Value: `0`

Create a header class selector

- Pad the header with the value within the variable `header-padding`

Create a `header-logo` class selector

- Position the `header-logo` with the value of the variable `header-logo-position`

Target the link inside the `header-logo` class

- Render the display using the value of the variable `header-logo-link-display`
- Position the links with the value of the variable `header-logo-link-position`
- Set the vertical position of the element using `header-logo-link-top`
- Set the horizontal position of the element using `header-logo-link-left`

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/28-style.css`

**💡 Solution — `styles/28-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-primary);
    --section-tagline-margin: 0;
    --button-display: inline-block;
    --button-padding: 1.5rem 3rem;
    --button-border: 0.2rem solid var(--color-primary);
    --button-color: var(--color-black);
    --button-text-decoration: none;
    --button-font-size: var(--font-size-large);
    --button-hover-color: var(--color-white);
    --button-hover-text-decoration: none;
    --button-hover-background: var(--color-primary);
    --header-padding: 4rem 0 0;
    --header-logo-position: relative;
    --header-logo-link-display: inline-block;
    --header-logo-link-position: absolute;
    --header-logo-link-top: -1rem;
    --header-logo-link-left: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.button {
    display: var(--button-display);
    padding: var(--button-padding);
    border: var(--button-border);
    font-size: var(--button-font-size);
    color: var(--button-color);
    text-decoration: var(--button-text-decoration);
}

.button:hover {
    color: var(--button-hover-color);
    text-decoration: var(--button-hover-text-decoration);
    background: var(--button-hover-background);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    --button-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}

.card-services .card-title {
    margin: 0;
}

.card-services a {
    display: block;
    padding: 2rem;
    background-color: var(--color-light-grey);
}

.card-services a:hover {
    color: var(--color-white);
    background-color: var(--color-primary);
    text-decoration: none;
}

.card-testimonial {
    text-align: center;
}

.card-testimonial .card-avatar {
    border-radius: 50%;
    width: 10rem;
    height: 10rem;
}

.card-testimonial .card-quote cite {
    display: block;
    padding-top: 1rem;
    color: var(--color-primary);
}

.section-hero {
    background-size: 90rem auto;
}

.section-hero .section-title {
    margin-bottom: 5rem;
}

.section-hero .section-inner {
    padding: 10rem 40rem 2rem 0;
}

.header {
    padding: var(--header-padding);
}

.header-logo {
    position: var(--header-logo-position);
}

.header-logo a {
    display: var(--header-logo-link-display);
    position: var(--header-logo-link-position);
    top: var(--header-logo-link-top);
    left: var(--header-logo-link-left);
}
```
### 29. Styling and custom properties for the nav

Based on `styles/28-style.css`

Edit the `nav-item-link-hover` property by setting its value to the `color-white`variable

Target the before pseudo elements of `nav-link` that is inside the `nav`

- Set the values of these elements to `empty` using `content`
- Absolutely position the targeted elements
- Set the vertical position to 0
- The horizontal position of the targeted elements should be 0
- Set the color of the background color of the targeted elements to the value `color-white`
- The width of the targeted elements should be set to 0
- Set the height to 20% of the root element value

Target the before pseudo elements of `nav-link` when `nav-item` is hover and is inside `nav`

- Set the background color of the elements to the variable `color-primary`
- Set the width of the elements to `100%`

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/29-style.css`

**💡 Solution — `styles/29-style.css`**

```css
/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */

/* Document
   ========================================================================== */

/**
 * 1. Correct the line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 */

html {
  line-height: 1.15; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
}

/* Sections
   ========================================================================== */

/**
 * Remove the margin in all browsers.
 */

body {
  margin: 0;
}

/**
 * Render the `main` element consistently in IE.
 */

main {
  display: block;
}

/**
 * Correct the font size and margin on `h1` elements within `section` and
 * `article` contexts in Chrome, Firefox, and Safari.
 */

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

/* Grouping content
   ========================================================================== */

/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */

hr {
  box-sizing: content-box; /* 1 */
  height: 0; /* 1 */
  overflow: visible; /* 2 */
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

pre {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/* Text-level semantics
   ========================================================================== */

/**
 * Remove the gray background on active links in IE 10.
 */

a {
  background-color: transparent;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */

abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: underline; /* 2 */
  text-decoration: underline dotted; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */

b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd `em` font sizing in all browsers.
 */

code,
kbd,
samp {
  font-family: monospace, monospace; /* 1 */
  font-size: 1em; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */

small {
  font-size: 80%;
}

/**
 * Prevent `sub` and `sup` elements from affecting the line height in
 * all browsers.
 */

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Embedded content
   ========================================================================== */

/**
 * Remove the border on images inside links in IE 10.
 */

img {
  border-style: none;
}

/* Forms
   ========================================================================== */

/**
 * 1. Change the font styles in all browsers.
 * 2. Remove the margin in Firefox and Safari.
 */

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-size: 100%; /* 1 */
  line-height: 1.15; /* 1 */
  margin: 0; /* 2 */
}

/**
 * Show the overflow in IE.
 * 1. Show the overflow in Edge.
 */

button,
input { /* 1 */
  overflow: visible;
}

/**
 * Remove the inheritance of text transform in Edge, Firefox, and IE.
 * 1. Remove the inheritance of text transform in Firefox.
 */

button,
select { /* 1 */
  text-transform: none;
}

/**
 * Correct the inability to style clickable types in iOS and Safari.
 */

button,
[type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

/**
 * Remove the inner border and padding in Firefox.
 */

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

/**
 * Restore the focus styles unset by the previous rule.
 */

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

/**
 * Correct the padding in Firefox.
 */

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

/**
 * 1. Correct the text wrapping in Edge and IE.
 * 2. Correct the color inheritance from `fieldset` elements in IE.
 * 3. Remove the padding so developers are not caught out when they zero out
 *    `fieldset` elements in all browsers.
 */

legend {
  box-sizing: border-box; /* 1 */
  color: inherit; /* 2 */
  display: table; /* 1 */
  max-width: 100%; /* 1 */
  padding: 0; /* 3 */
  white-space: normal; /* 1 */
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */

progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */

textarea {
  overflow: auto;
}

/**
 * 1. Add the correct box sizing in IE 10.
 * 2. Remove the padding in IE 10.
 */

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box; /* 1 */
  padding: 0; /* 2 */
}

/**
 * Correct the cursor style of increment and decrement buttons in Chrome.
 */

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

/**
 * 1. Correct the odd appearance in Chrome and Safari.
 * 2. Correct the outline style in Safari.
 */

[type="search"] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */

[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/**
 * 1. Correct the inability to style clickable types in iOS and Safari.
 * 2. Change font properties to `inherit` in Safari.
 */

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/* Interactive
   ========================================================================== */

/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */

details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */

summary {
  display: list-item;
}

/* Misc
   ========================================================================== */

/**
 * Add the correct display in IE 10+.
 */

template {
  display: none;
}

/**
 * Add the correct display in IE 10.
 */

[hidden] {
  display: none;
}

/* Custom properties
   ========================================================================== */

:root {
    --color-primary: #d73953;
    --color-black: #090909;
    --color-white: #ffffff;
    --color-light-grey: #f3f3f3;
    --color-dark-grey: #353535;
    --text-color: var(--color-black);
    --font-family-base: "Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-family-title: "Raleway", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-size-small: 1.2rem;
    --font-size-medium: 1.6rem;
    --font-size-large: 1.8rem;
    --font-size-x-large: 2.3rem;
    --font-size-xx-large: 4.8rem;
    --font-weight-regular: 400;
    --font-weight-bold: 700;
    --line-height-small: 1.2;
    --line-height-base: 1.5;
    --line-height-big: 1.8;
    --section-header-align: center;
    --section-tagline-transform: uppercase;
    --section-title-margin: 0;
    --section-title-color: var(--color-black);
    --section-padding: 5rem 0;
    --section-header-padding: 0 0 3rem;
    --section-body-padding: 0 0 3rem;
    --section-footer-padding: 3rem 0 0;
    --section-footer-align: center;
    --footer-padding: 5rem 0 1rem;
    --nav-item-font-family: var(--font-family-title);
    --nav-item-font-weight: var(--font-weight-bold);
    --nav-item-font-size: var(--font-size-medium);
    --nav-item-letter-spacing: .04rem;
    --nav-item-display: inline-block;
    --nav-item-margin: 0 0 3rem 0;
    --nav-item-link-hover: var(--color-white);
    --section-tagline-margin: 0;
    --button-display: inline-block;
    --button-padding: 1.5rem 3rem;
    --button-border: 0.2rem solid var(--color-primary);
    --button-color: var(--color-black);
    --button-text-decoration: none;
    --button-font-size: var(--font-size-large);
    --button-hover-color: var(--color-white);
    --button-hover-text-decoration: none;
    --button-hover-background: var(--color-primary);
    --header-padding: 4rem 0 0;
    --header-logo-position: relative;
    --header-logo-link-display: inline-block;
    --header-logo-link-position: absolute;
    --header-logo-link-top: -1rem;
    --header-logo-link-left: 0;
}

*, *:before, *:after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    font-size: 62.5%;
}

body {
    color: var(--text-color);
    font-family: var(--font-family-base);
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base);
}

a:link {
    color: var(--text-color);
    text-decoration: none;
}

a:visited {
    font-style: italic;
}

a:hover {
    text-decoration: underline;
}

a:active {
    background-color: var(--color-light-grey);
}

.button {
    display: var(--button-display);
    padding: var(--button-padding);
    border: var(--button-border);
    font-size: var(--button-font-size);
    color: var(--button-color);
    text-decoration: var(--button-text-decoration);
}

.button:hover {
    color: var(--button-hover-color);
    text-decoration: var(--button-hover-text-decoration);
    background: var(--button-hover-background);
}

.visually-hidden {
    display: none;
}

.card-category {
    color: var(--color-primary);
}

[data-section-theme="dark"] {
    --text-color: var(--color-white);
    --section-title-color: var(--color-white);
    --button-color: var(--color-white);
    background: var(--color-black);
}

.section {
    padding: var(--section-padding);
}

.section-header {
    text-align: var(--section-header-align);
    padding: var(--section-header-padding);
}

.section-body {
    padding: var(--section-body-padding);
}

.section-footer {
    padding: var(--section-footer-padding);
    text-align: var(--section-footer-align);
}

.section-title {
    font-family: var(--font-family-title);
    font-size: var(--font-size-xx-large);
    font-weight: var(--font-weight-bold);
    margin: var(--section-title-margin);
    color: var(--section-title-color);
}

.section-tagline {
    color: var(--color-primary);
    font-family: var(--font-family-title);
    text-transform: var(--section-tagline-transform);
    font-weight: var(--font-weight-bold);
    margin: var(--section-tagline-margin);
}

.container {
    width: 960px;
    margin-left: auto;
    margin-right: auto;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-family-title);
    font-weight: var(--font-weight-bold);
}

.navbar-menu {
    float: right;
}

.nav {
    margin: 0;
    padding: 0;
    list-style-type: none;
    text-align: center;
}

.nav .nav-item {
    font-family: var(--nav-item-font-family);
    font-weight: var(--nav-item-font-weight);
    font-size: var(--nav-item-font-size);
    letter-spacing: var(--nav-item-letter-spacing);
    display: var(--nav-item-display);
    margin: var(--nav-item-margin);
}

.nav .nav-link {
    display: block;
    padding: 0.5rem 1rem;
}

.nav .nav-link:hover {
    color: var(--nav-item-link-hover);
}

.nav .nav-link::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    background-color: var(--color-white);
    width: 0;
    height: 0.2rem;
}

.nav .nav-item:hover .nav-link::before {
    background-color: var(--color-primary);
    width: 100%;
}

ul.row {
    margin: 0;
    padding: 0;
    list-style-type: none;
}

.row::after {
    content: "";
    display: table;
    clear: both;
}

[class^="col-"] {
    float: left;
    padding: 0.5rem;
}

.col-1-3 {
    width: 33.33%;
}

.col-1-2 {
    width: 50%;
}

.footer-copyright {
    margin: 0;
    font-size: var(--font-size-small);
    color: var(--text-color);
}

.footer ul {
    text-align: right;
}

.footer {
    padding: var(--footer-padding);
}

.footer-address {
    color: var(--text-color);
}

.social-link {
    display: block;
}

.social-link svg {
    fill: var(--text-color);
}

.card-services .card-title {
    margin: 0;
}

.card-services a {
    display: block;
    padding: 2rem;
    background-color: var(--color-light-grey);
}

.card-services a:hover {
    color: var(--color-white);
    background-color: var(--color-primary);
    text-decoration: none;
}

.card-testimonial {
    text-align: center;
}

.card-testimonial .card-avatar {
    border-radius: 50%;
    width: 10rem;
    height: 10rem;
}

.card-testimonial .card-quote cite {
    display: block;
    padding-top: 1rem;
    color: var(--color-primary);
}

.section-hero {
    background-size: 90rem auto;
}

.section-hero .section-title {
    margin-bottom: 5rem;
}

.section-hero .section-inner {
    padding: 10rem 40rem 2rem 0;
}

.header {
    padding: var(--header-padding);
}

.header-logo {
    position: var(--header-logo-position);
}

.header-logo a {
    display: var(--header-logo-link-display);
    position: var(--header-logo-link-position);
    top: var(--header-logo-link-top);
    left: var(--header-logo-link-left);
}
```
### 30. Fix the works section

Based on `styles/29-style.css`

Target `card-outer ` within the `card-work`

- Relatively position the element
- Hide any overflow

Target the image inside `card-image` inside `card-work`

- The height of these elements should be `30rem`
- The width of this element should be 100%
- Property: `object-fit`, Value: `cover`
- Vertically align to the bottom

Target `card-inner` inside `card-work`

- Absolutely position the element
- Vertically position with `-0.1rem` on the top
- Horizontally position the element with `-0.1rem` on the left
- Horizontally position the element with `-0.1rem` on the right
- Set the `z-index` to `1`

Target `card-inner` when card-work is `hover`

- Set the background color to this value: `rgba(0, 0, 0, 0.7)`

Target `card-title` inside `card-work`

- Center align the text
- Margins all around should be `0`
- Opacity should be set to its lowest value
- The height of the selected elements should be `100%`
- The position should be relative

Target the link inside `card-title` and `card-work`

- Make sure elements display as blocks
- Text should not be decorated
- Padding on the top should be `45%`

Create the after pseudo elements of the link (inside `card-title` and `card-work`)

- Absolutely position the selected elements
- Set the top, right, left, and bottom positions to be 0
- The content property of these elements should have an empty value

Target `card-title` when `card-work` is hover

- The opacity of these elements should be set to the value of `1`

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/30-style.css`

**💡 Solution — `styles/30-style.css`**

```css

```
### 31. Add quotes decoration on testimonials

Target the card-quote that is inside the card-testimonial

- Style it so that the position is relative to its parent

Target the before pseudo-element of card-quote that is inside the card-testimonial

- The content should be set to the value `\201C`
- Absolutely position the selected elements
- The vertical position of the selected elements should be `-4.5rem`
- The horizontal position from the left should be `-1rem`
- The foreground color of the selected elements should be set to `#efeded`
- The size of fonts should be `10rem`
- The `z-index` should be set to `-1`

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/31-style.css`

**💡 Solution — `styles/31-style.css`**

```css

```
### 32. Incorporating transitions

**Create some custom properties**

- Name: `transition-duration`, Value: `.3s`
- Name: `transition-cubic-bezier`, Value: `cubic-bezier(0.17, 0.67, 0, 1.01)`

**Add transformations on the card work**

Target the card-image when card-work is hover

- Use the transform property to apply a scale transform with a value of  `scale(1.2)`

Target the card-outer when card-work is hover

 - Use the transform property apply a scale transform to make the elements shrink. Use  `scale(0.95)`

**Add animations on the navigation items**

Inside `.nav .nav-link::before`

- Use the shorthand property `transition` and have it use the value of `var(--transition-duration) var(--transition-cubic-bezier)`

**Animate the button background**

In the hover state of the button class

- The duration of the transition should be set to the variable `transition-duration`
- The transition effect should be applied to the `color` and `background-color` properties (`transition-property`)

**Add transitions on the card works**

Inside `card-work:hover .card-image`

- Use the shorthand property `transition` and have it use the value of `var(--transition-duration) var(--transition-cubic-bezier)`

Inside `.card-work .card-inner`

- Use the shorthand property `transition` and have it use the value of `var(--transition-duration) var(--transition-cubic-bezier)`

**Does not have to pass w3c**

**Repo:**

-   GitHub repository: `holbertonschool-web_front_end`
-   Directory: `CSS_advanced`
-   File: `styles/32-style.css`

**💡 Solution — `styles/32-style.css`**

```css

```

<!-- solution -->
