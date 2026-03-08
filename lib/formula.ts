export function evaluateFormula(
    formula: string,
    cells: any
){
    try{
        if(formula.startsWith("=SUM")){
            const range=formula
            .replace("=SUM(","")
            .replace(")","")
            .split(",");
            return(
                Number(cells[range[0]])+
                Number(cells[range[1]])
            );
        }
        if(formula.startsWith("=")){
            const exp=formula.slice(1);
            const replaced=exp.replace(
                /[A-Z][0-9]+/g,
                (match)=>cells[match]||0
            );
            return eval(replaced);
        }
        return formula;
    }catch{
        return "ERR";
    }
    
}