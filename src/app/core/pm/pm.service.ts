import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, ReplaySubject, tap } from 'rxjs';
import { PM } from './pm.types';
import { environment } from '../../../env/environment';

@Injectable({ providedIn: 'root' })
export class PmService {
    private _httpClient = inject(HttpClient);
    private _pm: ReplaySubject<PM> = new ReplaySubject<PM>(1);

    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Setter & getter for pm
     *
     * @param value
     */
    set pm(value: PM) {
        // Store the value
        this._pm.next(value);
    }

    get pm$(): Observable<PM> {
        return this._pm.asObservable();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Get the current signed-in pm data
     */
    getPM(): Observable<PM> {
        return this._httpClient.get<PM>('api/common/pm').pipe(
            tap((pm) => {
                this._pm.next(pm);
            })
        );
    }

    getPmByRe(re:number): Observable<any> {
        return this._httpClient.get<PM[]>(`${environment.apiUrl}/pms?re=${re}`).pipe(
            map(response => response[0] as PM)
        );
    }

    /**
     * Update the pm
     *
     * @param pm
     */
    update(pm: PM): Observable<any> {
        return this._httpClient.patch<PM>('api/common/pm', { pm }).pipe(
            map((response) => {
                this._pm.next(response);
            })
        );
    }
}
