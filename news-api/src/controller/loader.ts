enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
}

enum HttpStatus {
  UNAUTHORIZED = 401,
  NOT_FOUND = 404,
}

type Callback<T> = (data: T) => void;

type LoaderOptions = Record<string, string | number | boolean>;

interface GetRespParams {
  endpoint: string;
  options?: LoaderOptions;
}

class Loader {
  private baseLink: string;
  private options: LoaderOptions;

  constructor(baseLink: string, options: LoaderOptions) {
    this.baseLink = baseLink;
    this.options = options;
  }

  public getResp<T>(
    { endpoint, options = {} }: GetRespParams,
    callback: Callback<T> = (): void => {
      console.error('No callback for GET response');
    }
  ): void {
    this.load<T>(HttpMethod.GET, endpoint, callback, options);
  }

  private errorHandler(res: Response): Response {
    if (!res.ok) {
      if (
        res.status === (HttpStatus.UNAUTHORIZED as number) ||
        res.status === (HttpStatus.NOT_FOUND as number)
      ) {
        console.log(
          `Sorry, but there is ${String(res.status)} error: ${res.statusText}`
        );
      }
      throw new Error(res.statusText);
    }

    return res;
  }

  private makeUrl(options: LoaderOptions, endpoint: string): string {
    const urlOptions: LoaderOptions = { ...this.options, ...options };
    let url = `${this.baseLink}${endpoint}?`;

    Object.keys(urlOptions).forEach((key: string): void => {
      url += `${key}=${String(urlOptions[key])}&`;
    });

    return url.slice(0, -1);
  }

  private load<T>(
    method: HttpMethod,
    endpoint: string,
    callback: Callback<T>,
    options: LoaderOptions = {}
  ): void {
    fetch(this.makeUrl(options, endpoint), { method })
      .then((res: Response) => this.errorHandler(res))
      .then((res: Response) => res.json() as Promise<T>)
      .then((data: T): void => {
        callback(data);
      })
      .catch((err: unknown): void => {
        console.error(err instanceof Error ? err : new Error(String(err)));
      });
  }
}

export default Loader;
