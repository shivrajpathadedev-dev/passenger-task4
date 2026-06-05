import { Injectable } from '@angular/core';
import { Ipasschild, Ipassenger, Ires } from '../model/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
passenger: Array<Ipassenger> = [
  {
    id: "101",
    fullname: "Rahul Patil",
    checkedIn: true,
    checkInDate: 1719801000000,
    children: null
  },
  {
    id: "102",
    fullname: "Sneha Joshi",
    checkedIn: false,
    checkInDate: null,
    children: [
      { name: "Aarav", age: 8 },
      { name: "Anaya", age: 5 }
    ]
  },
  {
    id: "103",
    fullname: "Vikas Sharma",
    checkedIn: true,
    checkInDate: 1719887400000,
    children: null
  },
  {
    id: "104",
    fullname: "Priya Deshmukh",
    checkedIn: false,
    checkInDate: null,
    children: [
      { name: "Riya", age: 3 }
    ]
  },
  {
    id: "105",
    fullname: "Amit Kulkarni",
    checkedIn: true,
    checkInDate: 1719973800000,
    children: [
      { name: "Kabir", age: 10 },
      { name: "Siya", age: 6 }
    ]
  }
];
  fullname: any;
  constructor() { }

  getdata():Observable<Ipassenger[]>{
    return of(this.passenger)
  }

  removepass(id:string):Observable<Ires<Ipassenger>>{
    let get_index=this.passenger.findIndex(t=>t.id===id)
    let remove=this.passenger.splice(get_index,1)

    return of({
      msg:`The passenger ${remove[0].fullname} is removed successfully!!!`,
      data:remove[0]
    })
  }

  updatepass(updatepass:Ipassenger):Observable<Ires<Ipassenger>>{
    let get_index=this.passenger.findIndex(t=>t.id===updatepass.id)
    this.passenger[get_index]=updatepass
    return of({
      msg:`the passenger ${updatepass.fullname} is updated successfully!!!`,
      data:updatepass
    })
  }
}
