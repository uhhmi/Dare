/* eslint-disable no-unused-vars */

import { useTranslation } from "react-i18next";
import * as ui from "../components/utils/icons/UIcons.jsx";
import * as ux from "../components/utils/icons/UxIcons.jsx"
import * as pin from "../components/utils/icons/UxPins.jsx"


function Thanks () {
  const { t } = useTranslation();

  return <div className="mt-10 p-2 max-w-6xl bg-bland font-Manjari text-bland-shadow text-center md:text-left base_border wrap">
    <header className="m-2 p-2 font-Funnel text-center text-lg underline">
      <h1>{t("thanksInfo1")} <a href="https://www.svgrepo.com/"><ux.SvgRepoIcon style={{ "display": "inline"}}/></a></h1>
      <p>{t("thanksInfo2")}</p>
    </header>

    <section className="grid gap-4 m-2 p-2">
      <article>
        <h2>Dazzle Line Icons, 
          <a 
            href="https://dazzleui.gumroad.com/l/dazzleiconsfree?ref=svgrepo.com"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Dazzle UI
          </a>
        </h2>

        <div className="flex justify-center md:justify-end">
          <ui.BookIcon />
          <ui.SearchIcon />
          <ui.ArrowActiveIcon />
          <ui.DoublePageIcon />
          <ui.DisplayIcon />
        </div> 
      </article>

      <article>
        <h2>Zest Interface Icons, 
          <a 
            href="https://github.com/32pixelsCo/zest-icons/tree/master"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > zest
          </a>
        </h2>
        <ui.SinglePageIcon className="m-auto md:float-right" />
      </article>

      <article>
        <h2>Software Mansion Broken Icons, 
          <a 
            href="https://github.com/kamilagraf/react-swm-icon-pack?ref=svgrepo.com"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Software Mansion
          </a>
        </h2>
        <div className="flex justify-center md:justify-end">
          <ui.ZoomInIcon />
          <ui.ZoomOutIcon />
        </div> 
      </article>

      <article>
        <h2>Teenyicons Outlined Icons, 
          <a 
            href="https://github.com/teenyicons/teenyicons?ref=svgrepo.com"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > teenyicons</a>
        </h2>
        <ui.PdfIcon className="m-auto md:float-right"/>
      </article>

      <article>
        <h2> Iconsax Duotone Line Icons, 
          <a 
            href="https://github.com/lusaxweb/iconsax?ref=svgrepo.com"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Iconsax
          </a>
        </h2>
        <div className="flex justify-center md:justify-end">
          <ui.ArrowIcon direction="up" />
          <ui.ArrowIcon direction="right" />
          <ui.ArrowIcon direction="down" />
          <ui.ArrowIcon direction="left" />
          <ui.AddIcon />
          <ui.MenuIcon />
        </div> 
      </article>

      <article>
        <h2>Orchid Line Interface Icons,
          <a 
            href="https://orchid.software/en/docs/icons/?ref=svgrepo.com"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Orchid
          </a>
        </h2>
        <ui.LoginIcon className="m-auto md:float-right"/>
      </article>
      
      <article>
        <h2> Lifestyle Tritone Icons, 
          <a 
            href="https://www.svgrepo.com/collection/lifestyle-tritone-icons/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > SVG Repo
          </a>
        </h2>
        <div className="flex justify-center md:justify-end">
          <ui.RecordIcon />
          <ui.CollectIcon />
        </div>
      </article>

      <article>
        <h2> Christmas 19, 
          <a 
            href="https://www.svgrepo.com/collection/christmas-19/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > SVG Repo
          </a>
        </h2>
        <ux.StarsIcon className="m-auto md:float-right"/>
      </article>

      <article>
        <h2>Education Bordered Flat Vectors,
          <a 
            href="https://dribbble.com/Madebyelvis?ref=svgrepo.com" 
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Madebyelvis
          </a>
        </h2>
        <ux.SunIcon className="m-auto md:float-right"/>
      </article>

      <article>
        <h2>Planet Explorer Borderd Vectors,
          <a 
            href="https://www.instagram.com/xiyou0608/" 
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Xiyou0608
          </a>
        </h2>
        <ux.MoonIcon className="m-auto md:float-right"/>
      </article>

      <article>
        <h2>Colored Object Line Icons,
          <a 
            href="https://tympanus.net/codrops/2015/12/23/freebie-colored-line-icons-svg-ai-png/?ref=svgrepo.com" 
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Juan Sarmiento
          </a>
        </h2>
        <ux.CloudsIcon className="m-auto md:float-right"/>
      </article>

      <article>
        <h2>Isometric 3d Interface Icons, 
          <a 
            href="https://www.svgrepo.com/collection/isometric-3d-interface-icons/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > SVG Repo
          </a>
        </h2>
        <div className="flex justify-center md:float-right">
          <pin.HomePin />
          <pin.FemalePin />
          <pin.MalePin />
          <pin.PurplePin />
          <pin.GoldenPin />
          <pin.DefaultPin />
        </div> 
      </article>

      <article>
        <h2>Food Line Filled Vectors, 
          <a 
            href="https://www.svgrepo.com/collection/food-line-filled-vectors/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > SVG Repo
          </a>
        </h2>
        <div className="flex justify-center md:float-right">
          <pin.CactusPin />
          <pin.CheesePin />
          <pin.FishPin />
          <pin.StrawberryPin />
          <pin.OrangePin />
        </div> 
      </article>

      <article>
        <h2>Origami Filled Line Vectors, 
          <a 
            href="https://www.svgrepo.com/author/Lima%20Studio/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > Lima Studio
          </a>
        </h2>
        <div className="flex justify-center md:float-right">
          <pin.OrigamiHeartIcon />
        </div> 
      </article>

      <article>
        <h2>Electronic And Web Element Collection, 
          <a 
            href="https://www.svgrepo.com/collection/food-line-filled-vectors/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > SVG Repo
          </a>
        </h2>
        <div className="flex justify-center md:float-right">
          <ui.SuccessIcon />
          <ui.ErrorIcon />
        </div> 
      </article>

      <article>
        <h2>Web 5, 
          <a 
            href="https://www.svgrepo.com/collection/food-line-filled-vectors/"
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > SVG Repo
          </a>
        </h2>
        <div className="flex justify-center md:float-right">
          <ui.InfoIcon />
          <ui.WarningIcon />
        </div> 
      </article>

      <article className="m-auto">
        <h2>Soco St Various Illustration Vectors,
          <a 
            href="https://soco-st.com/" 
            target="_blank"
            className="text-blue-400 hover:text-blue-600 visited:text-purple-500"
          > soco-st
          </a>
        </h2>
        <ux.HomeBooks />
      </article>
    </section>
  </div>
};

export default Thanks;
