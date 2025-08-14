class Car{
    #brand;
    #model;
    speed;
    trunk;
    constructor(carDetails){
        this.#brand=carDetails.brand;
        this.#model=carDetails.model;
        this.speed=carDetails.speed;
        this.trunk=carDetails.trunk
    };
    displayInfo(){
        console.log(`Brand:${this.#brand} and Model:${this.#model}`)
    }
    go(){
        this.speed+=5;
        console.log(this.speed)
    }
    breack(){
        this.speed-=5;
        console.log(this.speed)
    }
    openTrunk(){
        if(this.trunk===undefined){
            console.log('dont have a trunk')
        }else{
            this.trunk=true;
            if(this.trunk===true){
                console.log('opened the trunk')
            }
        }
        
    }
    closeTrunk(){
        if(this.trunk===undefined){
            console.log('dont have a trunk')
        }else{
            this.trunk=false;
            if(this.trunk===false){
                console.log('closed the trunk')

            }
        }
        
    }
}


class RaceCar extends Car{
    acceleration;
    constructor(carDetails){
        super(carDetails)
        this.acceleration=carDetails.acceleration;
    }
    go(){
        if(this.speed+this.acceleration<300){
            this.speed+=this.acceleration;
            console.log(this.speed)
        }else{
            this.speed=300;
            console.log(this.speed)
        }
    }
    
    
}

const cars=[
    {
        brand:'Toyota',
        model:'Corola',
        speed:0,
        trunk:false,

    },
    {
        brand:"Tesla",
        model:"Model 3",
        speed:0,
        trunk:false,
    },
    {
        brand:'McLaren',
        model:"F1",
        type:'Super Car',
        speed:0,
        acceleration:20,
    }
].map((carDetails)=>{
    if(carDetails.type==='Super Car'){
        return new RaceCar(carDetails)
    }else{
        return new Car(carDetails);

    }
})

const car1=cars[1];
car1.displayInfo()
car1.go();
car1.go();
car1.breack();
car1.openTrunk();
console.log(car1.trunk)
car1.closeTrunk();
console.log(car1.trunk)
const car2=cars[2];
car2.displayInfo();
car2.go();
car2.go();
car2.go();

car2.breack();
car2.openTrunk()
car2.brand='Changed'
car2.displayInfo()
