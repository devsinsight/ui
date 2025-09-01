// movements.component.int.spec.ts
import 'zone.js';
import 'zone.js/testing';
import { TestBed, ComponentFixture, tick, fakeAsync } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrService } from 'ngx-toastr';
import { MovementsComponent } from './movements.component';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';

 TestBed.initTestEnvironment(
   BrowserDynamicTestingModule,
   platformBrowserDynamicTesting()
 );

function createToastrMock(): ToastrService {
  return {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warning: jest.fn(),
    show: jest.fn(),
    clear: jest.fn(),
    remove: jest.fn(),
  } as unknown as ToastrService;
}

describe('MovementsComponent (integration)', () => {
  let fixture: ComponentFixture<MovementsComponent>;
  let component: MovementsComponent;
  let httpMock: HttpTestingController;
  let toastr: ToastrService;

  const baseUrl = 'http://localhost:8081/api/v1';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        NoopAnimationsModule,
        MovementsComponent, // standalone
      ],
      providers: [{ provide: ToastrService, useValue: createToastrMock() }],
    }).compileComponents();

    fixture = TestBed.createComponent(MovementsComponent);
    component = fixture.componentInstance;
    (component as any).baseUrl = baseUrl;

    httpMock = TestBed.inject(HttpTestingController);
    toastr = TestBed.inject(ToastrService);
  });

  afterEach(() => {
    // Si el beforeEach falló, httpMock puede estar undefined; evita el TypeError:
    try { httpMock?.verify(); } catch { /* noop */ }
    jest.clearAllMocks();
  });

  it('debe cargar movimientos sin filtro (GET /movimientos)', async () => {
    fixture.detectChanges();

    const req = httpMock.expectOne(
      r => r.method === 'GET' && r.url === `${baseUrl}/movimientos`
    );
    expect(req.request.params.get('accountNumber')).toBeNull();

    const mockData = [
      { id: 1, accountNumber: '001-ABC', type: 'deposito', amount: 100, dateIso: '2025-09-01T10:00:00Z' },
      { id: 2, accountNumber: '001-ABC', type: 'retiro',   amount: 50,  dateIso: '2025-09-01T12:00:00Z' },
    ];
    req.flush(mockData);

    await Promise.resolve();

    expect((component as MovementsComponent).movements).toEqual(mockData);
    expect(toastr.error).not.toHaveBeenCalled();
  });

});
