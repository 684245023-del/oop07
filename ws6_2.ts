class WeatherStation {
    private _celcius: number;
    constructor(c:number){
        this._celcius = c;
    }
    get farenheit():number{
        return (this._celcius *9/5)+32
    }
    set farenheit(f:number){
        if(f<=-459.67){console.error("adsolute zero Error")};
        this._celcius = (f-32)*5/9;
    }
    get celcius():number{
        return this._celcius;
    }
}
const station1 =new WeatherStation(30);
console.log(`${station1.farenheit} Farenheit`);
station1.farenheit =-500;
console.log(`${station1.celcius} celcius ${station1.farenheit} Farenheit`);