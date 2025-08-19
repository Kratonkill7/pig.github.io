const API_KEY = "5ecf5bd52c524455b67d3e43134dff1d";
const BASE_URL = "https://newsapi.org/v2/";

function createAppData() {
  return {
    options: {
      methods: ["everything", "top-headlines"],
      sources: [],
      categories: ["business", "entertainment", "general", "health", "science", "sports", "technology"],
      languages: ["ar", "de", "en", "es", "fr", "he", "it", "nl", "no", "pt", "ru", "se", "ud", "zh"],
      countries: ["ae", "ar", "at", "au", "be", "bg", "br", "ca", "ch", "cn", "co", "cu", "cz", "de", "eg", "fr", "gb", "gr", "hk", "hu", "id", "ie", "il", "in", "it", "jp", "kr", "lt", "lv", "ma", "mx", "my", "ng", "nl", "no", "nz", "ph", "pl", "pt", "ro", "rs", "ru", "sa", "se", "sg", "si", "sk", "th", "tr", "tw", "ua", "us", "ve", "za"],
    },
    req: {
      done: false,
      method: "top-headlines",
      q: "",
      categories: [],
      lang: "",
      countries: [],
      sources: [],
      domains: [],
      orderBy: "",
      searched: ""
    },
    articles: [],

    async init() {
      const endpoint = BASE_URL + "sources?apiKey=" + API_KEY;
      let resp = await fetch(endpoint);
      let data = await resp.json();
      console.log("sono passato dal fetch" + data);
      this.options.sources = data.sources;
      console.dir(this.options.sources);
    },
    async getNews() {
      let endpoint = BASE_URL + this.req.method + "?apiKey=" + API_KEY;

      if (this.req.q) {
        endpoint += "&q=" + this.req.q;
        this.req.searched = this.req.q;
      }
      
      if (this.req.categories && this.req.categories.length > 0) {
        endpoint += "&category=" + this.req.categories.join(",");
      }
      
      if (this.req.lang) {
        endpoint += "&language=" + this.req.lang;
      }
      
      if (this.req.countries && this.req.countries.length > 0) {
        endpoint += "&country=" + this.req.countries.join(",");
      }
      
      if (this.req.sources && this.req.sources.length > 0) {
        endpoint += "&sources=" + this.req.sources.join(",");
      }
      
      if (this.req.domains && this.req.domains.length > 0) {
        endpoint += "&domains=" + this.req.domains.join(",");
      }
      
      var resp = await fetch(endpoint);
      if(resp!=null){
        console.log(resp);
        var data = await resp.json();
        this.articles = data.articles;
        this.req.done = true;
      }else this.req.done = false;
    },
  };
}

const app = createAppData();
app.init().then(() => {
  PetiteVue.createApp(app).mount("#app");
});

/* Questo è per far andare la topbar*/ 
window.addEventListener("scroll", function() {
  const topbar = document.getElementById("topbar");
  if (window.scrollY > 200) {
    document.body.classList.add("scrolled");
    topbar.classList.add("visible");
  } else {
    document.body.classList.remove("scrolled");
    topbar.classList.remove("visible");
  }
});


