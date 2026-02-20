import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  users = [
    {
      initials: 'JD',
      name: 'John Doe',
      email: 'john.doe@company.com',
      role: 'Administrator',
      status: 'Active',
      statusClass: 'badge-solid-green',
    },
    {
      initials: 'SA',
      name: 'Sarah Adams',
      email: 'sarah.a@company.com',
      role: 'Editor',
      status: 'Pending',
      statusClass: 'badge-solid-amber',
    },
    {
      initials: 'MR',
      name: 'Mark Ross',
      email: 'm.ross@company.com',
      role: 'Viewer',
      status: 'Inactive',
      statusClass: 'badge-solid-red',
    },
    {
      initials: 'EM',
      name: 'Emily Moore',
      email: 'emily@company.com',
      role: 'Manager',
      status: 'Active',
      statusClass: 'badge-solid-green',
    },
  ];
}
