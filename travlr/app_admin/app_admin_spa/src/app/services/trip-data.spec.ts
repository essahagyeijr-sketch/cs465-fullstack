import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class TripDataService {

  private apiURL = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  private getHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('travlr-token')}`
      })
    };
  }

  // GET ALL TRIPS
  getTrips() {
    return this.http.get(`${this.apiURL}/trips`);
  }

  // GET ONE TRIP
  getTrip(tripCode: string) {
    return this.http.get(`${this.apiURL}/trips/${tripCode}`);
  }

  // ADD TRIP
  addTrip(trip: any) {
    return this.http.post(
      `${this.apiURL}/trips`,
      trip,
      this.getHeaders()
    );
  }

  // UPDATE TRIP
  updateTrip(tripCode: string, trip: any) {
    return this.http.put(
      `${this.apiURL}/trips/${tripCode}`,
      trip,
      this.getHeaders()
    );
  }

  // DELETE TRIP
  deleteTrip(tripCode: string) {
    return this.http.delete(
      `${this.apiURL}/trips/${tripCode}`,
      this.getHeaders()
    );
  }
}