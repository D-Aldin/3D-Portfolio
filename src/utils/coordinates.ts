const coordinateN = document.getElementById('coordinateN')?.childNodes;
const coordinateE = document.getElementById('coordinateE')?.childNodes;


export function manageCoordinates(currentPosition: string) {
    if(coordinateN && coordinateE)
    switch (currentPosition) {
        case 'landingPage':
            coordinatesCounter(38.4500, 45.5432)
            
            
            break;
        case 'aboutMe':
            coordinatesCounter(38.8543, 45.5693)
            break
    
        default:
            break;
    }
}


function coordinatesCounter(finalCoordinateN: number, finalCoordinateE: number) {
    if(coordinateN && coordinateE) {

        let initNCoordinate = Number(coordinateN[0].textContent)
        let initECoordinate = Number(coordinateE[1].textContent)

        console.log(initNCoordinate);
        
if(initNCoordinate < finalCoordinateN || initECoordinate < finalCoordinateE) {
        setInterval(() => {
            
                initNCoordinate += 0.01
                coordinateN[0].textContent = String(initNCoordinate.toFixed(4))
                        
                initECoordinate += 0.01;
                coordinateE[1].textContent = String(initECoordinate.toFixed(4))
            
            

            
        }, 32);
}
    
    
    }


   
    
}