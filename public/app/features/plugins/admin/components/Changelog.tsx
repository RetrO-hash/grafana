import { css, cx } from '@emotion/css';

import { type GrafanaTheme2 } from '@grafana/data';
import { useStyles2, RenderUserContentAsHTML } from '@grafana/ui';

interface Props {
  sanitizedHTML: string;
}

export const Changelog = ({ sanitizedHTML }: Props) => {
  const styles = useStyles2(getStyles);

  return (
    <RenderUserContentAsHTML
      content={sanitizedHTML ?? 'No changelog was found'}
      component="div"
      className={cx(styles.changelog)}
    />
  );
};

const getStyles = (theme: GrafanaTheme2) => ({
  changelog: css({
    'h1:first-of-type': {
      display: 'none',
    },
    'h2:first-of-type': {
      marginTop: 0,
    },
    h2: {
      marginTop: theme.spacing(2),
      marginBottom: theme.spacing(1),
    },
    li: {
      marginLeft: theme.spacing(4),
    },
    a: {
      color: theme.colors.text.link,
      '&:hover': {
        color: theme.colors.text.link,
        textDecoration: 'underline',
      },
    },
  }),
});
