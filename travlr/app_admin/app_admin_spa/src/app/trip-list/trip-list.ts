import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';
import { TripEdit } from '../trip-edit/trip-edit';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, TripCard, TripEdit],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css',
})
export class TripList implements OnInit {
  trips: Trip[] = [];
  selectedTrip: Trip | null = null;

  constructor(private tripService: TripDataService) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (data: Trip[]) => {
        this.trips = data;
      },
      error: (err: any) => {
        console.error('Error loading trips:', err);
      }
    });
  }

  onEditTrip(trip: Trip): void {
    this.selectedTrip = { ...trip };
  }

  onAddTrip(): void {
    this.selectedTrip = null;
  }

  onTripSaved(): void {
    this.loadTrips();
    this.selectedTrip = null;
  }
}