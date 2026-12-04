const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");


const urls = [
  "https://mdarksa.com",
  "https://pyramidslimousine.com/",
  "https://trust-ta.com/",
  "https://royalautohaus.de/",
  "https://wekelgold.com/",
  "https://nforsan.com/",
  "https://delta-gebaeude.de/",
  "https://expertlng.com",
  "https://insanshield.com/",
  "https://bluesky-transport.com/",
  "https://zegato.net/",
  "https://htn-ls.com/",
  "https://amwajalmoheet.com/",
  "https://alsalemtranslation.sa/",
  "https://nadhafaplus.com/",
  "https://stage-backdrops.net",
  "https://krosspacks.com/",
  "https://khimarwtarha.com/",
  "http://oveloclassic.com/",
  "https://ornixsteel.com/",
  "https://apteka-sharm-eg.com/",
  "https://dreamsteel1.com/",
  "http://ucpaegypt.com/",
  "https://mujitourhurghada.com/",
  "https://lavita-tours.com/",
  "https://pharaonvoyage.com/",
  "https://sayapemas.com/",
  "https://bookingseyahaty.com/",
  "https://maxtourhurghada.com/",
  "https://holidaygate-travel.com/"
];


function cleanName(url){
  return url
    .replace(/^https?:\/\//,"")
    .replace("www.","")
    .replace(/[^a-zA-Z0-9]/g,"-");
}


async function screenshot(){

  const browser = await chromium.launch({
    headless:true
  });


  fs.mkdirSync("screenshots/Desktop-1440x900",{recursive:true});
  fs.mkdirSync("screenshots/Mobile-390x844",{recursive:true});


  const report=[];


  for(const site of urls){

    const name=cleanName(site);


    // Desktop
    try{

      const page =
        await browser.newPage({
          viewport:{
            width:1440,
            height:900
          }
        });


      await page.goto(site,{
        waitUntil:"networkidle",
        timeout:60000
      });


      await page.screenshot({
        path:
        `screenshots/Desktop-1440x900/${name}.png`
      });


      await page.close();


      report.push({
        site,
        desktop:"success"
      });


    }catch(e){

      report.push({
        site,
        desktop:"failed",
        error:e.message
      });

    }



    // Mobile

    try{

      const context =
        await browser.newContext({
          ...devices["iPhone 13"]
        });


      const page =
        await context.newPage();


      await page.goto(site,{
        waitUntil:"networkidle",
        timeout:60000
      });


      await page.screenshot({
        path:
        `screenshots/Mobile-390x844/${name}.png`
      });


      await context.close();


      report.push({
        site,
        mobile:"success"
      });


    }catch(e){

      report.push({
        site,
        mobile:"failed",
        error:e.message
      });

    }


  }


  fs.writeFileSync(
    "screenshots/report.json",
    JSON.stringify(report,null,2)
  );


  await browser.close();

}


screenshot();
