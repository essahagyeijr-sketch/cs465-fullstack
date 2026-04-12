import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-edit.html',
  styleUrl: './trip-edit.css'
})
export class TripEdit implements OnChanges {
  @Input() trip: Trip | null = null;
  @Output() tripSaved = new EventEmitter<void>();

  formData: Trip = this.getEmptyTrip();

  constructor(private tripService: TripDataService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['trip']) {
      this.formData = this.trip ? { ...this.trip } : this.getEmptyTrip();
    }
  }

  getEmptyTrip(): Trip {
    return {
      code: '',
      name: '',
      length: '',
      start: '',
      resort: '',
      perPerson: '',
      image: '',
      description: ''
    };
  }

  onSubmit(): void {
    console.log('Submitting trip:', this.formData);

    if (this.formData._id) {
      this.tripService.updateTrip(this.formData._id, this.formData).subscribe({
        next: () => {
          alert('Trip updated successfully');
          this.formData = this.getEmptyTrip();
          this.tripSaved.emit();
        },
        error: (err: any) => {
          console.error('Update error:', err);
          alert('Update failed');
        }
      });
    } else {
      this.tripService.addTrip(this.formData).subscribe({
        next: () => {
          alert('Trip added successfully');
          this.formData = this.getEmptyTrip();
          this.tripSaved.emit();
        },
        error: (err: any) => {
          console.error('Add error:', err);
          alert('Add failed');
        }
      });
    }
  }

  onDelete(): void {
    if (!this.formData._id) return;

    this.tripService.deleteTrip(this.formData._id).subscribe({
      next: () => {
        alert('Trip deleted successfully');
        this.formData = this.getEmptyTrip();
        this.tripSaved.emit();
      },
      error: (err: any) => {
        console.error('Delete error:', err);
        alert('Delete failed');
      }
    });
  }
}