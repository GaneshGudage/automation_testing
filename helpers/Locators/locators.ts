export type HomeLocators = {
  readonly home: string;
  readonly homepage: string;
  readonly shop: string;
  readonly demo_site: string;
  readonly arrivals: string;
  readonly slider1: string;
  readonly [key: string]: string;
};

export class Locators {
  static readonly Home_locators: HomeLocators = {
    home: "//li[@id='menu-item-50']",
    homepage:"//a[@title='Automation Practice Site']",
    shop: "//li[@id='menu-item-40']",
    demo_site: "//li[@id='menu-item-251']",
    slider1: "//div[@id='n2-ss-6-align']",
    arrivals: "div[class*='sub_column_1-0-2-']",
  };

  private constructor() {}
}

export default Locators;
