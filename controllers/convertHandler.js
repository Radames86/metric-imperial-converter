function ConvertHandler() {
  
 this.getNum = function (input) {
    let result;

    const match = input.match(/^[\d./]+/); 
    if (!match) return 1; 

    const numStr = match[0]; 
    const slashCount = (numStr.match(/\//g) || []).length; 
    if (slashCount > 1) return 'invalid number'; 

    if (slashCount === 1) { 
      const parts = numStr.split('/'); 
      const numerator = parseFloat(parts[0]); 
      const denominator = parseFloat(parts[1]); 
      result = numerator / denominator; 
      return result; 
    }

    result = parseFloat(numStr); 
    return result; 
  };
  
 this.getUnit = function (input) {
    let result;

    const match = input.match(/[a-zA-Z]+$/); 
    if (!match) return 'invalid unit'; 

    const unit = match[0].toLowerCase(); 
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg']; 

    if (!validUnits.includes(unit)) return 'invalid unit'; 

    result = unit === 'l' ? 'L' : unit; 
    return result; 
  };
  
  this.getReturnUnit = function (initUnit) {
    let result;

    const map = { 
      gal: 'L', 
      L: 'gal', 
      mi: 'km', 
      km: 'mi', 
      lbs: 'kg', 
      kg: 'lbs', 
    }; 

    result = map[initUnit]; 
    return result; 
  };

  this.spellOutUnit = function (unit) {
    let result;

    const map = { 
      gal: 'gallons', 
      L: 'liters', 
      mi: 'miles', 
      km: 'kilometers', 
      lbs: 'pounds', 
      kg: 'kilograms', 
    }; 

    result = map[unit]; 
    return result; 
  };
  
   this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    const map = { 
      gal: galToL, 
      L: 1 / galToL, 
      mi: miToKm, 
      km: 1 / miToKm, 
      lbs: lbsToKg, 
      kg: 1 / lbsToKg, 
    }; 

    result = initNum * map[initUnit]; 
    return parseFloat(result.toFixed(5)); 
  };
  
   this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    let result;

    result = `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`; 
    return result; 
  };
  
}

module.exports = ConvertHandler;
