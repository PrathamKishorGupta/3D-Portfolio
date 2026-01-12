import "boxicons/css/boxicons.min.css";


const Header = () => {
    // simple fuction to toggle the mobile menu
    const toggleMobileMenu = () => {
        // get the mobile menu element
        const mobileMenu = document.getElementById('mobilemenu')
        if(mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.remove('hidden')
        }
        else
        {
            mobileMenu.classList.add('hidden');
        }
    }


  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-5">  
      {/* lg:px-5 → Apply left and right padding of 80px only on large screens and above. */}

      <h1 className="test-3xl md:text-2xl lg:text-2xl font-medium m-0">
        {/* lg:text-3xl → Apply left and right padding of 80px only on large screens and above. */}
        PortFolio
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-12">
        <a
          className="text-base tracking-wider transition-colors hover:text-grey-300"
          href="#"
        >
          COMPANY
        </a>

        <a
          className="text-base tracking-wider transition-colors hover:text-grey-300"
          href="#"
        >
          FEATURES
        </a>

        <a
          className="text-base tracking-wider transition-colors hover:text-grey-300"
          href="#"
        >
          RESOURCES
        </a>

        <a
          className="text-base tracking-wider transition-colors hover:text-grey-300"
          href="#"
        >
          DOCS
        </a>
      </nav>

      <button className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">
        Sign in
      </button>

      {/* Menu Button for mobile  user */}
      <button onClick={toggleMobileMenu} className="md-hidden text-3xl p-2 z-50">
        <i class="bx bx-menu-alt-right"></i>
      </button> 

      {/* Menu button - hidden by-default */}
      <div id="mobilemenu" className="hidden fixed top-17 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-70 backdrop-blur-md">
        <nav className="flex flex-col gap-6 items-center">
          <a
            className="text-base tracking-wider transition-colors hover:text-grey-300"
            href="#"
          >
            COMPANY
          </a>

          <a
            className="text-base tracking-wider transition-colors hover:text-grey-300"
            href="#"
          >
            FEATURES
          </a>

          <a
            className="text-base tracking-wider transition-colors hover:text-grey-300"
            href="#"
          >
            RESOURCES
          </a>

          <a
            className="text-base tracking-wider transition-colors hover:text-grey-300"
            href="#"
          >
            DOCS
          </a>
        </nav>
      </div>
    </header>
    );
};


export default Header;
