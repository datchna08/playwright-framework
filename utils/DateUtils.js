
exports.DateUtils = 
class DateUtils{
    static generateEmail(firstname){
        return `${firstname}${Date.now()}@email.com`
    }
}